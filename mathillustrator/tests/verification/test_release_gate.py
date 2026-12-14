"""Verification of the verification runner's fail-closed invariants."""
import importlib.util
import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest import mock

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('mathillustrator_release_gate', HERE / 'release_gate.py')
gate = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gate)


class GateContractTests(unittest.TestCase):
    def fake_completed(self, stdout='', returncode=0, stderr=''):
        return mock.Mock(stdout=stdout, stderr=stderr, returncode=returncode)

    def run_fake(self, name, output, returncode=0, kind='node', env=None, stderr=''):
        with mock.patch.object(gate, 'check_prerequisites', return_value=None), mock.patch.object(
                gate.subprocess, 'run', return_value=self.fake_completed(output, returncode, stderr)):
            return gate.run_check(name, ['node'], 2, kind, {} if env is None else env)

    def test_inline_browser_graph_preserves_module_identity_and_content(self):
        import base64
        fixture_spec = importlib.util.spec_from_file_location('browser_fixture', gate.ROOT / 'tests/browser_smoke.py')
        fixture = importlib.util.module_from_spec(fixture_spec)
        fixture_spec.loader.exec_module(fixture)
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / 'src').mkdir()
            entry = root / 'src/app.mjs'
            entry.write_text("import {a} from './a.mjs?cut=new';\nimport {b} from './a.mjs?cut=old';\nimport {a as c} from './a.mjs?cut=new';\n", encoding='utf8')
            (root / 'src/a.mjs').write_text("export {x} from './leaf.mjs?cut=next';\nexport const a='cut=round28', b=2;\n", encoding='utf8')
            (root / 'src/leaf.mjs').write_text('export const x=1;', encoding='utf8')
            app, imports = fixture.inline_module_graph(root)
            self.assertEqual(set(imports), {'mi/a.mjs?cut=new', 'mi/a.mjs?cut=old', 'mi/leaf.mjs?cut=next'})
            self.assertEqual(app.count("'mi/a.mjs?cut=new'"), 2)
            self.assertNotEqual(imports['mi/a.mjs?cut=new'], imports['mi/a.mjs?cut=old'])
            decoded = base64.b64decode(imports['mi/a.mjs?cut=new'].split(',', 1)[1]).decode()
            self.assertIn("from 'mi/leaf.mjs?cut=next'", decoded)
            self.assertIn("a='cut=round28'", decoded)
            (root / 'src/leaf.mjs').unlink()
            with self.assertRaises(FileNotFoundError):
                fixture.inline_module_graph(root)

    def test_self_tests_are_required_in_each_profile(self):
        for profile in ('quick', 'local', 'release'):
            specs = gate.command_specs(profile, 10000)
            tests = [argv for name, argv, *_ in specs if name == 'verification-self-tests']
            self.assertEqual(len(tests), 1)
            self.assertIn('tests/verification/test_release_gate.py', tests[0])

    def test_native_startup_checks_are_required_in_every_profile(self):
        for profile in ('quick', 'local', 'release'):
            checks = {name: (argv, kind) for name, argv, _, kind in gate.command_specs(profile, 1200)}
            self.assertEqual(checks['asset-version'][0][-1], 'tests/verification/asset_version.py')
            argv, kind = checks['startup-module-linking']
            self.assertEqual(kind, 'node')
            self.assertIn('--experimental-vm-modules', argv)
            self.assertEqual(argv[-1], 'tests/startup_stale_module_graph.mjs')
            argv, kind = checks['browser-native-http-startup']
            self.assertEqual(kind, 'browser')
            self.assertEqual(argv[-1], 'tests/browser_startup_integrity.py')

    def test_asset_version_is_deterministic_and_detects_edits(self):
        asset_spec = importlib.util.spec_from_file_location('asset_version', HERE / 'asset_version.py')
        asset = importlib.util.module_from_spec(asset_spec)
        asset_spec.loader.exec_module(asset)
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / 'src').mkdir()
            entry = root / 'src/app.mjs'
            entry.write_text("import './leaf.mjs?cut=old';", encoding='utf8')
            leaf = root / 'src/leaf.mjs'
            leaf.write_text('export const x=1;', encoding='utf8')
            (root / 'index.html').write_text('<script src="./src/app.mjs?cut=old"></script>', encoding='utf8')
            token, changes = asset.plan(root)
            self.assertEqual(len(changes), 2)
            for path, data in changes.items():
                path.write_bytes(data.encode('utf8'))
            self.assertEqual(asset.plan(root), (token, {}))
            leaf.write_text('export const x=2;', encoding='utf8')
            updated, stale = asset.plan(root)
            self.assertNotEqual(token, updated)
            self.assertEqual(len(stale), 2)
            self.assertIn('cut='+token, entry.read_text())

    def test_asset_version_rejects_missing_module_before_write(self):
        asset_spec = importlib.util.spec_from_file_location('asset_version', HERE / 'asset_version.py')
        asset = importlib.util.module_from_spec(asset_spec)
        asset_spec.loader.exec_module(asset)
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / 'src').mkdir()
            entry = root / 'src/app.mjs'
            original = "import './missing.mjs?cut=old';"
            entry.write_text(original, encoding='utf8')
            with self.assertRaisesRegex(ValueError, 'missing or unsafe module'):
                asset.plan(root)
            self.assertEqual(entry.read_text(), original)

    def test_hosted_assets_reject_missing_stale_and_wrong_mime(self):
        import hashlib
        payload = b'export const x=1;'
        manifest = {'release': 'round123', 'files': {'src/app.mjs': hashlib.sha256(payload).hexdigest()}}
        for status, body, mime, expected in (
            (200, payload, 'text/javascript; charset=utf-8', ''),
            (404, b'', 'text/html', 'HTTP 404'),
            (200, b'old', 'text/javascript', 'SHA256 mismatch'),
            (200, payload, 'text/html', 'invalid MIME'),
            (302, b'', 'text/html', 'HTTP 302'),
        ):
            with self.subTest(status=status, body=body, mime=mime):
                response = mock.Mock(status=status, headers={'content-type': mime})
                response.body.return_value = body
                request = mock.Mock()
                request.get.return_value = response
                result = gate.verify_hosted_assets(request, 'https://example.invalid/mathillustrator/', manifest)
                self.assertEqual(bool(result), bool(expected))
                if expected:
                    self.assertIn(expected, result[0])
                request.get.assert_called_once_with('https://example.invalid/mathillustrator/src/app.mjs?cut=round123', timeout=15000, max_redirects=0)
                response.dispose.assert_called_once()

    def test_manifest_tracks_exact_bytes_and_gallery(self):
        asset_spec = importlib.util.spec_from_file_location('asset_version', HERE / 'asset_version.py')
        asset = importlib.util.module_from_spec(asset_spec)
        asset_spec.loader.exec_module(asset)
        import hashlib
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / 'examples').mkdir()
            gallery = root / 'examples/gallery-test.json'
            gallery.write_bytes(b'{}')
            before = asset.release_manifest(root)
            self.assertEqual(before['files']['examples/gallery-test.json'], hashlib.sha256(b'{}').hexdigest())
            gallery.write_bytes(b'{ }')
            after = asset.release_manifest(root)
            self.assertNotEqual(before['release'], after['release'])
            gallery.unlink()
            self.assertNotIn('examples/gallery-test.json', asset.release_manifest(root)['files'])

    def test_recent_bug_browser_workflows_are_selected_by_profile(self):
        expected_common = {
            'browser-recent-input-assist': 'tests/browser_round246_input_assist.py',
            'browser-implicit-color-range': 'tests/browser_implicit_color_range.py',
            'browser-plot-control-matrix': 'tests/browser_plot_control_matrix.py',
        }
        expected_full = {
            'browser-recent-freehand': 'tests/browser_round146_freehand_shapes.py',
            'browser-recent-panel-resize': 'tests/browser_panel_resize_current.py',
            'browser-tikzcd-layout': 'tests/browser_round196_layout_aware_tikz.py',
            'browser-runtime-localization': 'tests/browser_round174_i18n_runtime.py',
            'browser-trash-dependencies': 'tests/browser_round335_trash_dependencies.py',
            'browser-oblique-geometry': 'tests/browser_round35_oblique_geometry.py',
            'browser-ellipse-ui': 'tests/browser_round24_ellipse_ui.py',
            'browser-footer-center': 'tests/browser_round345_footer_center.py',
            'browser-tutorial-headers': 'tests/browser_round180_tutorial_headers.py',
            'browser-auto-orbit': 'tests/browser_round339_auto_orbit.py',
            'browser-camera-clipping': 'tests/browser_round334_camera_clipping.py',
            'browser-supported-exports': 'tests/browser_round51f_exports_plotglyphs.py',
        }
        for profile in ('quick', 'local', 'release'):
            specs = gate.command_specs(profile, 10000)
            selected = {name: (argv, timeout, kind) for name, argv, timeout, kind in specs}
            for name, path in expected_common.items():
                self.assertIn(name, selected, profile)
                argv, timeout, kind = selected[name]
                self.assertEqual(argv[-1], path)
                self.assertEqual(kind, 'browser')
                self.assertGreaterEqual(timeout, 90)
                self.assertTrue((gate.ROOT / path).is_file(), path)
            for name, path in expected_full.items():
                if profile == 'quick':
                    self.assertNotIn(name, selected)
                    continue
                self.assertIn(name, selected, profile)
                argv, timeout, kind = selected[name]
                self.assertEqual(argv[-1], path)
                self.assertEqual(kind, 'browser')
                self.assertGreaterEqual(timeout, 90)
                self.assertTrue((gate.ROOT / path).is_file(), path)
            self.assertEqual(len(selected), len(specs), 'Duplicate verification check name')

    def test_recent_bug_browser_workflows_fail_closed_without_execution(self):
        for name in ('browser-recent-input-assist', 'browser-implicit-color-range', 'browser-plot-control-matrix', 'browser-recent-freehand', 'browser-recent-panel-resize'):
            self.assertEqual(self.run_fake(name, '', kind='browser')['status'], 'INCOMPLETE')
            self.assertEqual(self.run_fake(name, 'PASS', returncode=1, kind='browser')['status'], 'FAIL')

    def test_self_tests_cannot_pass_with_empty_discovery(self):
        result = self.run_fake('verification-self-tests', '', kind='python')
        self.assertEqual(result['status'], 'INCOMPLETE')
        result = self.run_fake('verification-self-tests', '', kind='python', stderr='Ran 0 tests in 0.001s\n\nOK\n')
        self.assertEqual(result['status'], 'INCOMPLETE')

    def test_self_tests_require_real_success_summary(self):
        result = self.run_fake('verification-self-tests', '', kind='python', stderr='Ran 24 tests in 0.3s\n\nOK\n')
        self.assertEqual(result['status'], 'PASS')
        result = self.run_fake('verification-self-tests', '', kind='python', stderr='Ran 24 tests in 0.3s\n\nFAILED (failures=1)\n')
        self.assertEqual(result['status'], 'INCOMPLETE')

    def test_empty_node_suite_cannot_pass(self):
        output = '# tests 0\n# pass 0\n# fail 0\n# cancelled 0\n# skipped 0\n# todo 0\n'
        self.assertEqual(self.run_fake('node-regressions', output)['status'], 'INCOMPLETE')

    def test_missing_node_summary_cannot_pass(self):
        self.assertEqual(self.run_fake('node-regressions', 'success')['status'], 'INCOMPLETE')

    def test_skipped_node_tests_cannot_pass(self):
        output = '# tests 4\n# pass 3\n# fail 0\n# cancelled 0\n# skipped 1\n# todo 0\n'
        self.assertEqual(self.run_fake('node-regressions', output)['status'], 'INCOMPLETE')

    def test_valid_node_summary_passes(self):
        output = '# tests 4\n# pass 4\n# fail 0\n# cancelled 0\n# skipped 0\n# todo 0\n'
        self.assertEqual(self.run_fake('node-regressions', output)['status'], 'PASS')

    def test_incomplete_or_cancelled_node_summary_cannot_pass(self):
        valid = '# tests 4\n# pass 4\n# fail 0\n# cancelled 0\n# skipped 0\n# todo 0\n'
        for output in (valid.replace('# cancelled 0\n', ''), valid.replace('# cancelled 0', '# cancelled 1'), valid + '# pass 4\n'):
            self.assertEqual(self.run_fake('node-regressions', output)['status'], 'INCOMPLETE')

    def test_missing_code_module_is_a_failure_not_missing_tooling(self):
        result = self.run_fake('node-regressions', '', 1, stderr="Error: Cannot find module './broken.mjs'")
        self.assertEqual(result['status'], 'FAIL')

    def test_optimized_python_cannot_pass_browser_checks(self):
        result = self.run_fake('browser-startup', '', kind='browser', env={'PYTHONOPTIMIZE': '1'})
        self.assertEqual(result['status'], 'INCOMPLETE')

    def test_browser_empty_output_cannot_pass(self):
        self.assertEqual(self.run_fake('browser-startup', '', kind='browser')['status'], 'INCOMPLETE')

    def test_browser_unrelated_output_cannot_pass(self):
        self.assertEqual(self.run_fake('browser-startup', 'hello', kind='browser')['status'], 'INCOMPLETE')

    def test_browser_positive_marker_passes(self):
        self.assertEqual(self.run_fake('browser-startup', 'CHROMIUM_ISOLATED_SMOKE_PASS', kind='browser')['status'], 'PASS')

    def test_browser_false_json_does_not_pass(self):
        self.assertEqual(self.run_fake('browser-scene-lifecycle', '{"passed": false}', kind='browser')['status'], 'INCOMPLETE')

    def test_release_without_hosted_url_is_incomplete(self):
        self.assertEqual(gate.hosted_check(None)['status'], 'INCOMPLETE')
        self.assertEqual(gate.hosted_check('http://example.invalid')['status'], 'FAIL')

    def test_real_timeout_is_failure(self):
        import subprocess
        with mock.patch.object(gate, 'check_prerequisites', return_value=None), mock.patch.object(
                gate.subprocess, 'run', side_effect=subprocess.TimeoutExpired(['node'], 2, output=b'partial stdout', stderr=b'actual error')):
            result = gate.run_check('node-regressions', ['node'], 2, 'node', {})
        self.assertEqual(result['status'], 'FAIL')
        self.assertEqual(result['stdoutTail'], 'partial stdout')
        self.assertEqual(result['stderrTail'], 'actual error')

    def test_missing_required_runtime_is_incomplete(self):
        with mock.patch.object(gate, 'check_prerequisites', return_value='Node.js not available'):
            result = gate.run_check('node-regressions', ['node'], 2, 'node', {})
        self.assertEqual(result['status'], 'INCOMPLETE')

    def test_inventory_requires_every_original_module(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / 'src').mkdir()
            (root / 'tests' / 'verification').mkdir(parents=True)
            (root / 'src' / 'app.mjs').write_text('export {};')
            (root / 'tests' / 'legacy.test.mjs').write_text('')
            (root / 'tests' / 'browser_example.py').write_text('assert True')
            manifest = {'schemaVersion': 1, 'sourceModules': ['src/app.mjs'],
                        'nodeTestModules': ['tests/legacy.test.mjs'], 'pythonTestModules': ['tests/browser_example.py']}
            (root / 'tests' / 'verification' / 'baseline_inventory.json').write_text(json.dumps(manifest))
            self.assertEqual(gate.validate_baseline_inventory(root)['status'], 'PASS')
            (root / 'tests' / 'legacy.test.mjs').unlink()
            result = gate.validate_baseline_inventory(root)
            self.assertEqual(result['status'], 'FAIL')
            self.assertIn('legacy.test.mjs', result['reason'])

    def test_deleted_browser_script_fails_inventory(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / 'src').mkdir()
            (root / 'tests' / 'verification').mkdir(parents=True)
            (root / 'src' / 'app.mjs').write_text('export {};')
            (root / 'tests' / 'base.test.mjs').write_text('')
            browser = root / 'tests' / 'browser_example.py'
            browser.write_text('assert True')
            inventory = {'schemaVersion': 1, 'sourceModules': ['src/app.mjs'],
                         'nodeTestModules': ['tests/base.test.mjs'],
                         'pythonTestModules': ['tests/browser_example.py']}
            (root / 'tests' / 'verification' / 'baseline_inventory.json').write_text(json.dumps(inventory))
            self.assertEqual(gate.validate_baseline_inventory(root)['status'], 'PASS')
            browser.unlink()
            result = gate.validate_baseline_inventory(root)
            self.assertEqual(result['status'], 'FAIL')
            self.assertIn('browser_example.py', result['reason'])

    def test_all_python_tests_are_parsed_by_checker(self):
        import subprocess
        result = subprocess.run([sys.executable, 'tests/verification/check_python_syntax.py'],
                                cwd=gate.ROOT, capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr + result.stdout)
        self.assertIn('PYTHON_SOURCE_SYNTAX_PASS', result.stdout)

    def test_syntax_checker_rejects_broken_python(self):
        import subprocess
        source = (HERE / 'check_python_syntax.py').read_text()
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / 'tests' / 'verification').mkdir(parents=True)
            (root / 'tests' / 'verification' / 'check_python_syntax.py').write_text(source)
            (root / 'tests' / 'browser_broken.py').write_text('def incomplete(:\n')
            result = subprocess.run([sys.executable, str(root / 'tests' / 'verification' / 'check_python_syntax.py')],
                                    capture_output=True, text=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn('browser_broken.py', result.stderr + result.stdout)

    def test_current_inventory_is_complete(self):
        result = gate.validate_baseline_inventory()
        self.assertEqual(result['status'], 'PASS', result)
        self.assertGreaterEqual(result['sourceModules'], 37)
        self.assertGreaterEqual(result['nodeTestModules'], 187)
        self.assertGreaterEqual(result['pythonTestModules'], 318)

    def test_local_selection_includes_recent_regressions(self):
        specs = gate.command_specs('local', 10000)
        names = {name for name, *_ in specs}
        for name in ('browser-unnamed-algebra', 'browser-transform-objects',
                     'browser-shortcuts', 'browser-paste', 'browser-editing-history',
                     'browser-atlas', 'browser-atlas-fidelity', 'browser-implicit-topology',
                     'browser-planar-label-fidelity', 'browser-spatial-export-matrix',
                     'browser-legacy-2d-sweep', 'browser-inversion-glyph',
                     'browser-derived-geometry', 'browser-tikzcd-export', 'browser-history-trash',
                     'browser-dependency-locks', 'browser-orbit-detail', 'browser-dense-preview-export'):
            self.assertIn(name, names)
        node = next(argv for name, argv, *_ in specs if name == 'node-regressions')
        self.assertIn('--test-concurrency=2', node)

    def test_coverage_reporter_requires_zero_exit_evidence(self):
        import subprocess
        if not gate.shutil.which('node'):
            self.skipTest('Node.js unavailable')
        root = HERE.parents[1]
        catalog = json.loads((HERE / 'coverage_catalog.json').read_text())
        needed = {'tests/verification/run_kernel_properties.mjs'}
        for op in catalog['operations']:
            needed.update(op.get('browserTests') or [])
            needed.update(op.get('benchmarkTests') or [])
        entries = [{'name': 'math-properties' if p.endswith('run_kernel_properties.mjs') else p,
                    'command': ['node', p], 'status': 'PASS', 'returnCode': 0}
                   for p in sorted(needed)]
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / 'evidence.json'
            def report():
                return subprocess.run(['node', 'tests/verification/report_coverage.mjs',
                                       '--evidence-file=' + str(path)], cwd=root,
                                      capture_output=True, text=True)
            path.write_text(json.dumps({'schemaVersion': 1, 'checks': entries}))
            good = report()
            self.assertEqual(good.returncode, 0, good.stderr + good.stdout[-500:])
            self.assertIn('"executedVerified": 28', good.stdout)
            entries[0]['returnCode'] = 1
            path.write_text(json.dumps({'schemaVersion': 1, 'checks': entries}))
            bad = report()
            self.assertEqual(bad.returncode, 2, bad.stderr + bad.stdout[-500:])
            self.assertNotIn('"executedVerified": 28', bad.stdout)
            # A forged suffix path must not certify the declared script.
            entries[0]['returnCode'] = 0
            entries[0]['command'] = ['node', 'unrelated/' + entries[0]['command'][1]]
            path.write_text(json.dumps({'schemaVersion': 1, 'checks': entries}))
            suffix_spoof = report()
            self.assertEqual(suffix_spoof.returncode, 2, suffix_spoof.stderr)


    def test_spatial_consolidation_workflows_required(self):
        required = {'browser-r692', 'browser-r693', 'browser-r694', 'browser-r698',
                    'browser-r706', 'browser-r711', 'browser-r720', 'browser-r726',
                    'browser-r651-sections', 'browser-r756-sustained', 'browser-r798', 'browser-r801'}
        for profile in ('local', 'release'):
            self.assertTrue(required <= {name for name, _, _, _ in gate.command_specs(profile, 10000)})

    def test_browser_gate_scripts_have_assertions_and_entrypoints(self):
        import ast
        for name, argv, _, kind in gate.command_specs('local', 10000):
            if kind != 'browser':
                continue
            path = gate.ROOT / argv[1]
            with self.subTest(script=path.name):
                self.assertTrue(path.is_file())
                source = path.read_text(encoding='utf8')
                tree = ast.parse(source)
                self.assertTrue(any(isinstance(node, ast.Assert) for node in ast.walk(tree)),
                                f'{path.name} has no active assertion')
                self.assertTrue('__main__' in source or any(
                    isinstance(node, ast.With) and any(
                        isinstance(item.context_expr, ast.Call) and
                        isinstance(item.context_expr.func, ast.Name) and
                        item.context_expr.func.id == 'sync_playwright'
                        for item in node.items) for node in tree.body),
                    f'{path.name} has no direct execution entrypoint')

    def test_ui_coherence_campaign_registered(self):
        required = {'browser-r916', 'browser-r908', 'browser-r905', 'browser-r904', 'browser-r882', 'browser-r883', 'browser-r884', 'browser-r885', 'browser-r886', 'browser-r889', 'browser-r890', 'browser-r891', 'browser-r892', 'browser-r893', 'browser-r895', 'browser-r896', 'browser-r897', 'browser-r898', 'browser-r899'}
        for profile in ('local', 'release'):
            self.assertTrue(required <= {name for name, _, _, _ in gate.command_specs(profile, 10000)})
        self.assertTrue(required <= gate.PORTABLE_BROWSER_CHECKS)

    def test_native_touch_workflow_registered_without_cross_engine_cdp(self):
        for profile in ('quick', 'local', 'release'):
            self.assertIn('browser-spatial-native-touch-history', {name for name, *_ in gate.command_specs(profile, 1200)})
        self.assertNotIn('browser-spatial-native-touch-history', gate.PORTABLE_BROWSER_CHECKS)

    def test_recovery_workflow_registered(self):
        for profile in ('quick', 'local', 'release'):
            self.assertIn('browser-checkpoint37-recovery', {name for name, *_ in gate.command_specs(profile, 1200)})
        self.assertIn('browser-checkpoint37-recovery', gate.PORTABLE_BROWSER_CHECKS)
        for profile in ('quick', 'local', 'release'):
            self.assertIn('browser-checkpoint44-cache', {name for name, *_ in gate.command_specs(profile, 1200)})
        self.assertIn('browser-checkpoint44-cache', gate.PORTABLE_BROWSER_CHECKS)
        for workflow in ('browser-visual-dependency','browser-gallery-race'):
            for profile in ('quick','local','release'):
                self.assertIn(workflow, {name for name, *_ in gate.command_specs(profile,1200)})
            self.assertIn(workflow, gate.PORTABLE_BROWSER_CHECKS)

    def test_compatibility_matrix_required(self):
        self.assertEqual(gate.compatibility_specs('quick', 1200), [])
        for profile in ('local', 'release'):
            specs = gate.compatibility_specs(profile, 10000)
            self.assertEqual(len(specs), 196)
            self.assertTrue({'browser-ux-selection', 'browser-ux-drag', 'browser-ai-tutorial'} <= gate.PORTABLE_BROWSER_CHECKS)
            self.assertTrue({'browser-ux-placement', 'browser-spatial-preview'} <= {name for name, *_ in gate.command_specs(profile, 10000)})
            self.assertIn("browser-polytope", gate.PORTABLE_BROWSER_CHECKS)
            self.assertIn("browser-show-navigation", gate.PORTABLE_BROWSER_CHECKS)
            self.assertTrue({"browser-localization-properties", "browser-localization-runtime", "browser-localization-construction"} <= gate.PORTABLE_BROWSER_CHECKS)
            self.assertIn("browser-spatial-whole-transform", gate.PORTABLE_BROWSER_CHECKS)
            self.assertIn("browser-planar-appearance-checkpoint171", gate.PORTABLE_BROWSER_CHECKS)
            self.assertIn("browser-r268-closed-fill", gate.PORTABLE_BROWSER_CHECKS)
            self.assertIn("browser-mixed-scene-benchmark", gate.PORTABLE_BROWSER_CHECKS)
            self.assertTrue({'browser-planar-gesture-history', 'browser-transparent-plot-budget', 'browser-trash-entry-identity', 'browser-selection-lock-safety', 'browser-mixed-slider-clipboard', 'browser-plot-control-matrix', 'browser-bulk-appearance-capabilities', 'browser-spatial-transform-appearance', 'browser-shared-ui-typography', 'browser-suggestion-typography', 'browser-toolbar-shell-matrix', 'browser-shared-toolbar-typography', 'browser-plotting-alignment', 'browser-docked-properties', 'browser-settings-groups', 'browser-r829', 'browser-planar-inspector-matrix'} <= gate.PORTABLE_BROWSER_CHECKS)
            self.assertTrue({'browser-export-cancellation', 'browser-r573', 'browser-r576', 'browser-r656', 'browser-r830', 'browser-r832', 'browser-r834', 'browser-r839', 'browser-r841', 'browser-r842', 'browser-r843'}.issubset(gate.PORTABLE_BROWSER_CHECKS))
            for engine in ('firefox', 'webkit'):
                self.assertEqual({name.removesuffix('-' + engine) for name, _, _, _, e in specs if e == engine}, gate.PORTABLE_BROWSER_CHECKS)
            for _, argv, _, _, _ in specs:
                self.assertIn('launch_portable_browser', (gate.ROOT / argv[1]).read_text(encoding='utf8'))

    def test_compatibility_engine_evidence_fail_closed(self):
        for output, expected in [('PASS', 'INCOMPLETE'), ('BROWSER_ENGINE=chromium VERSION=144\nPASS', 'INCOMPLETE'), ('BROWSER_ENGINE=firefox VERSION=144\nPASS', 'PASS')]:
            with mock.patch.object(gate, 'run_check', return_value={'status': 'PASS', 'browserIdentities': __import__('re').findall(r'(?m)^BROWSER_ENGINE=(\S+) VERSION=(\S+)', output)}) as run:
                result = gate.run_compatibility_check('test', ['python'], 10, 'browser', 'firefox', {'MATHILLUSTRATOR_BROWSER': 'webkit'})
                self.assertEqual(result['status'], expected)
                self.assertEqual(run.call_args.args[4]['MATHILLUSTRATOR_BROWSER'], 'firefox')
        with mock.patch.object(gate, 'run_check', return_value={'status': 'INCOMPLETE'}):
            self.assertEqual(gate.run_compatibility_check('test', [], 10, 'browser', 'webkit', {})['status'], 'INCOMPLETE')

    def test_chromium_portable_engine_evidence(self):
        for identities, expected in [([], 'INCOMPLETE'), ([('firefox', '144')], 'INCOMPLETE'), ([('chromium', '144'), ('webkit', '1')], 'INCOMPLETE'), ([('chromium', '144')], 'PASS')]:
            with mock.patch.object(gate, 'run_check', return_value={'status': 'PASS', 'browserIdentities': identities}):
                result = gate.run_compatibility_check('test', [], 10, 'browser', 'chromium', {})
                self.assertEqual(result['status'], expected)

    def test_quick_catalog_check_does_not_claim_evidence(self):
        with tempfile.TemporaryDirectory() as tmp:
            output = Path(tmp) / 'result.json'
            completed = lambda name, *args, **kw: {
                'name': name, 'status': 'PASS', 'returnCode': 0, 'elapsedSeconds': 0,
            }
            with mock.patch.object(gate, 'command_specs', return_value=[]), \
                 mock.patch.object(gate, 'run_check', side_effect=completed), \
                 mock.patch.object(sys, 'argv', ['gate', '--profile', 'quick', '--output', str(output)]):
                self.assertEqual(gate.main(), 0)
            data = json.loads(output.read_text())
            self.assertFalse(data['coverageEvidenceExecuted'])
            self.assertEqual(data['checks'][-1]['name'], 'coverage-catalog')
            self.assertGreaterEqual(data['testInventory']['browserScripts'], 1)


if __name__ == '__main__':
    unittest.main()
