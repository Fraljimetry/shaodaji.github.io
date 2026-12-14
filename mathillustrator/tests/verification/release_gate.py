#!/usr/bin/env python3
"""Fail-closed, evidence-producing MathIllustrator verification runner.

Profiles: quick (development), local (pre-deployment), release (deployed certification).
Missing prerequisites => INCOMPLETE; failed executed check => FAIL. Always writes JSON.
"""
import argparse
import datetime as dt
import json
import hashlib
from urllib.parse import urljoin, quote
import os
from pathlib import Path
import shutil
import re
import subprocess
import sys
import time

ROOT = Path(__file__).resolve().parents[2]
DEFAULT_OUTPUT = ROOT / 'tests' / 'verification' / 'release_gate_result.json'


def validate_baseline_inventory(root=ROOT):
    """Fail closed if previously accepted source or regression modules vanish."""
    manifest = root / 'tests' / 'verification' / 'baseline_inventory.json'
    try:
        data = json.loads(manifest.read_text(encoding='utf8'))
        if data.get('schemaVersion') != 1:
            raise ValueError('Unsupported inventory manifest version')
        for field in ('sourceModules', 'nodeTestModules', 'pythonTestModules'):
            names = data[field]
            if not isinstance(names, list) or not names or len(names) != len(set(names)):
                raise ValueError('Invalid inventory ' + field)
            expected_prefix = 'src/' if field == 'sourceModules' else 'tests/'
            suffix = '.py' if field == 'pythonTestModules' else '.mjs'
            if any(not name.startswith(expected_prefix) or
                   any(part in ('', '.', '..') for part in Path(name).parts) or
                   (field != 'pythonTestModules' and '/' in name[len(expected_prefix):]) or
                   not name.endswith(suffix) for name in names):
                raise ValueError('Unsafe inventory path in ' + field)
        present_source = {'src/' + p.name for p in (root / 'src').glob('*.mjs')}
        present_nodes = {'tests/' + p.name for p in (root / 'tests').glob('*.test.mjs')}
        present_python = {p.relative_to(root).as_posix() for p in (root / 'tests').rglob('*.py')}
        missing = sorted((set(data['sourceModules']) - present_source) |
                         (set(data['nodeTestModules']) - present_nodes) |
                         (set(data['pythonTestModules']) - present_python))
        if missing:
            return dict(name='baseline-inventory', status='FAIL', reason='Missing baseline files: ' + ', '.join(missing))
        return dict(name='baseline-inventory', status='PASS',
                    sourceModules=len(present_source), nodeTestModules=len(present_nodes),
                    pythonTestModules=len(present_python),
                    baselineSourceModules=len(data['sourceModules']),
                    baselineNodeTestModules=len(data['nodeTestModules']),
                    baselinePythonTestModules=len(data['pythonTestModules']))
    except (OSError, ValueError, KeyError, TypeError) as exc:
        return dict(name='baseline-inventory', status='FAIL', reason=str(exc))


def command_specs(profile, cases):
    node = shutil.which('node')
    py = sys.executable
    if not node:
        node = 'node'
    checks = [
        ('asset-version', [py, 'tests/verification/asset_version.py'], 60, 'python'),
        ('module-syntax', [node, 'tests/verification/check_syntax.mjs'], 60, 'node'),
        ('python-test-syntax', [py, 'tests/verification/check_python_syntax.py'], 60, 'python'),
        ('verification-self-tests', [py, '-m', 'unittest', 'tests/verification/test_release_gate.py', '-q'], 90, 'python'),
        ('startup-module-linking', [node, '--experimental-vm-modules', 'tests/startup_stale_module_graph.mjs'], 60, 'node'),
        ('browser-native-http-startup', [py, 'tests/browser_startup_integrity.py'], 90, 'browser'),
        ('node-regressions', [node, '--test', '--test-concurrency=2', 'tests/*.test.mjs'], 900, 'node'),
        ('math-properties', [node, 'tests/verification/run_kernel_properties.mjs', '--seed=1511506142', f'--cases={cases}'], 240, 'node'),
        ('browser-startup', [py, 'tests/browser_smoke.py'], 90, 'browser'),
        ('browser-point-lines', [py, 'tests/browser_round76_remaining_points_lines.py'], 120, 'browser'),
        ('browser-seeded', [py, 'tests/browser_round102_seeded_interactions.py'], 120, 'browser'),
        # Regression of quoted-label bracket typing, closing-skip and Backspace fixes.
        ('browser-recent-input-assist', [py, 'tests/browser_round246_input_assist.py'], 120, 'browser'),
        ('browser-implicit-color-range', [py, 'tests/browser_implicit_color_range.py'], 120, 'browser'),
        ('browser-plotting-alignment', [py, 'tests/browser_plotting_alignment.py'], 120, 'browser'),
        ('browser-docked-properties', [py, 'tests/browser_properties_layout_current.py'], 120, 'browser'),
        ('browser-bulk-appearance-capabilities', [py, 'tests/browser_bulk_appearance_capabilities.py'], 120, 'browser'),
        ('browser-trash-entry-identity', [py, 'tests/browser_trash_entry_identity.py'], 120, 'browser'),
        ('browser-production-depth', [py, 'tests/browser_production_depth_checkpoint194.py'], 90, 'browser'),
        ('browser-depth-pixels', [py, 'tests/browser_depth_pixel_checkpoint192.py'], 90, 'browser'),
        ('browser-transparent-plot-budget', [py, 'tests/browser_transparent_plot_budget.py'], 180, 'browser'),
        ('browser-checkpoint44-cache', [py, 'tests/browser_checkpoint44_cache.py'], 120, 'browser'),
        ('browser-checkpoint37-recovery', [py, 'tests/browser_checkpoint37_recovery.py'], 120, 'browser'),
        ('browser-import-adversarial-checkpoint117', [py, 'tests/browser_import_adversarial_checkpoint117.py'], 120, 'browser'),
        ('browser-visual-dependency', [py, 'tests/browser_round33_visual_dependency.py'], 120, 'browser'),
        ('browser-gallery-race', [py, 'tests/browser_checkpoint57_gallery_race.py'], 120, 'browser'),
        ('browser-export-resource-lifecycle', [py, 'tests/browser_export_resource_lifecycle.py'], 120, 'browser'),
        ('browser-spatial-native-touch-history', [py, 'tests/browser_spatial_touch_history_audit.py'], 120, 'browser'),
        ('browser-planar-gesture-history', [py, 'tests/browser_planar_gesture_history.py'], 120, 'browser'),
        ('browser-spatial-mouse-history', [py, 'tests/browser_spatial_history_audit.py'], 120, 'browser'),
        ('browser-tablet-gesture-lifecycle', [py, 'tests/browser_round404_gesture_lifecycle.py'], 120, 'browser'),
        ('browser-selection-lock-safety', [py, 'tests/browser_selection_lock_safety.py'], 120, 'browser'),
        ('browser-mixed-slider-clipboard', [py, 'tests/browser_mixed_slider_clipboard.py'], 120, 'browser'),
        ('browser-spatial-clipping-audit', [py, 'tests/browser_spatial_clipping_audit.py'], 120, 'browser'),
        ('browser-spatial-whole-transform', [py, 'tests/browser_round630_whole_transforms.py'], 120, 'browser'),
        ('browser-spatial-transform-appearance', [py, 'tests/browser_spatial_transform_appearance.py'], 120, 'browser'),
        ('browser-shared-ui-typography', [py, 'tests/browser_shared_ui_typography.py'], 180, 'browser'),
        ('browser-suggestion-typography', [py, 'tests/browser_round250_suggestion_typography.py'], 180, 'browser'),
        ('browser-toolbar-shell-matrix', [py, 'tests/browser_toolbar_shell_matrix.py'], 180, 'browser'),
        ('browser-shared-toolbar-typography', [py, 'tests/browser_shared_toolbar_typography.py'], 180, 'browser'),
        ('browser-planar-inspector-matrix', [py, 'tests/browser_planar_inspector_matrix.py'], 240, 'browser'),
        ('browser-planar-undefined-checkpoint186', [py, 'tests/browser_planar_undefined_checkpoint186.py'], 120, 'browser'),
        ('browser-planar-appearance-checkpoint171', [py, 'tests/browser_planar_appearance_checkpoint171.py'], 240, 'browser'),
        ('browser-polytope', [py, 'tests/browser_polytope.py'], 120, 'browser'),
        ('browser-ux-placement', [py, 'tests/browser_ux01_spatial_placement.py'], 150, 'browser'),
        ('browser-ux-selection', [py, 'tests/browser_ux02_spatial_cycle.py'], 150, 'browser'),
        ('browser-ux-drag', [py, 'tests/browser_ux04_spatial_drag.py'], 150, 'browser'),
        ('browser-consistency-tools', [py, 'tests/browser_round1040_consistency.py'], 120, 'browser'),
        ('browser-consistency-gestures', [py, 'tests/browser_round1042_consistency.py'], 120, 'browser'),
        ('browser-spatial-parametric-curve', [py, 'tests/browser_round1051_curve3d.py'], 150, 'browser'),
        ('browser-spatial-parametric-coordinates', [py, 'tests/browser_round1054_spatial_coordinates.py'], 150, 'browser'),
        ('browser-spatial-palette-export', [py, 'tests/browser_round1058_spatial_palette_export.py'], 150, 'browser'),
        ('browser-plot-property-order', [py, 'tests/browser_round1061_plot_property_order.py'], 150, 'browser'),
        ('browser-spatial-plot-lifecycle', [py, 'tests/browser_round1060_spatial_plot_lifecycle.py'], 150, 'browser'),
        ('browser-spatial-plot-constraints', [py, 'tests/browser_round1066_plot_constraints.py'], 150, 'browser'),
        ('browser-spatial-plot-intersection-order', [py, 'tests/browser_round1071_plot_intersection_order.py'], 150, 'browser'),
        ('browser-spatial-plot-geometry-interaction', [py, 'tests/browser_round1077_plot_geometry_interaction.py'], 150, 'browser'),
        ('browser-expression-completeness', [py, 'tests/browser_round1048_expression_completeness.py'], 150, 'browser'),
        ('browser-ai-tutorial', [py, 'tests/browser_ai_project_tutorial.py'], 150, 'browser'),
        ('browser-spatial-preview', [py, 'tests/browser_round527_spatial_preview.py'], 150, 'browser'),
        ('browser-show-navigation', [py, 'tests/browser_show_navigation.py'], 120, 'browser'),
        ('browser-settings-groups', [py, 'tests/browser_round825_settings_groups.py'], 120, 'browser'),
        ('browser-plot-control-matrix', [py, 'tests/browser_plot_control_matrix.py'], 180, 'browser'),
    ]
    if profile in ('local', 'release'):
        checks += [
            # Recent production bugs: freehand conversion and responsive panel resizing.
            # Browser scripts cover interactive workflows; precise numerical boundaries
            # remain in automatically discovered Node regressions.
            ('browser-six-visible-plots', [py, 'tests/browser_round520_visibility.py'], 120, 'browser'),
            ('browser-dense-raster-roundtrip', [py, 'tests/browser_round212_implicit_scheduler.py'], 180, 'browser'),
            ('browser-recent-freehand', [py, 'tests/browser_round146_freehand_shapes.py'], 120, 'browser'),
            ('browser-responsive-planar', [py, 'tests/browser_round428_mobile_layout.py', '--mode', '2d'], 180, 'browser'),
            ('browser-responsive-spatial', [py, 'tests/browser_round428_mobile_layout.py', '--mode', '3d'], 180, 'browser'),
            ('browser-responsive-modals', [py, 'tests/browser_round429_mobile_edges.py'], 180, 'browser'),
            ('browser-recent-panel-resize', [py, 'tests/browser_panel_resize_current.py'], 120, 'browser'),
            ('browser-history', [py, 'tests/browser_round92_history.py'], 120, 'browser'),
            ('browser-trash-dependencies', [py, 'tests/browser_round335_trash_dependencies.py'], 120, 'browser'),
            ('browser-oblique-geometry', [py, 'tests/browser_round35_oblique_geometry.py'], 120, 'browser'),
            ('browser-ellipse-ui', [py, 'tests/browser_round24_ellipse_ui.py'], 120, 'browser'),
            ('browser-footer-center', [py, 'tests/browser_round345_footer_center.py'], 120, 'browser'),
            ('browser-tutorial-headers', [py, 'tests/browser_round180_tutorial_headers.py'], 120, 'browser'),
            ('browser-auto-orbit', [py, 'tests/browser_round339_auto_orbit.py'], 120, 'browser'),
            ('browser-camera-clipping', [py, 'tests/browser_round334_camera_clipping.py'], 150, 'browser'),
            ('browser-export-three-formats', [py, 'tests/browser_round107_3d_export.py'], 150, 'browser'),
            ('browser-supported-exports', [py, 'tests/browser_round51f_exports_plotglyphs.py'], 150, 'browser'),
            ('browser-history-trash', [py, 'tests/browser_round45_3d_trash_storage.py'], 150, 'browser'),
            ('browser-dependency-locks', [py, 'tests/browser_round262_lock_sync.py'], 120, 'browser'),
            ('browser-orbit-detail', [py, 'tests/browser_round45_3d_interaction.py'], 180, 'browser'),
            ('browser-dense-preview-export', [py, 'tests/browser_round205_3d_performance.py'], 150, 'browser'),
            ('browser-export-fidelity', [py, 'tests/browser_round108_export_fidelity.py'], 150, 'browser'),
            ('browser-export-guides', [py, 'tests/browser_round432_export_guides.py'], 150, 'browser'),
            ('browser-export-cancellation', [py, 'tests/browser_round109_export_interruptions.py'], 120, 'browser'),
            ('browser-scene-lifecycle', [py, 'tests/browser_round106_3d_lifecycle.py'], 150, 'browser'),
            ('browser-3d-gpu-fallback', [py, 'tests/browser_gpu3d_acceleration.py'], 150, 'browser'),
            ('node-performance', [node, 'tests/verification/benchmark_performance.mjs'], 100, 'node'),
            ('browser-performance', [py, 'tests/browser_round103_performance.py'], 150, 'browser'),
            ('browser-mixed-scene-benchmark', [py, 'tests/browser_mixed_scene_benchmark.py'], 180, 'browser'),
            ('browser-capacity-checkpoint144', [py, 'tests/browser_capacity_checkpoint144.py'], 180, 'browser'),
            ('browser-project-churn', [py, 'tests/browser_round104_churn.py'], 180, 'browser'),
            ('cache-stress', [node, '--expose-gc', 'tests/verification/benchmark_cache_stability.mjs'], 120, 'node'),
            ('cache-eviction', [node, 'tests/verification/benchmark_cache_eviction.mjs'], 120, 'node'),
            # Core current-generation acceptance paths; the historical Chromium archive
            # is inventoried separately and is NOT silently certified by this selection.
            ('browser-unnamed-algebra', [py, 'tests/browser_round290_algebra_unnamed_matrix.py'], 120, 'browser'),
            ('browser-transform-objects', [py, 'tests/browser_round292_transform_object_matrix.py'], 120, 'browser'),
            ('browser-shortcuts', [py, 'tests/browser_round293_object_clipboard.py'], 120, 'browser'),
            ('browser-paste', [py, 'tests/browser_round294_clipboard_polish.py'], 120, 'browser'),
            ('browser-editing-history', [py, 'tests/browser_round295_editing_consistency.py'], 120, 'browser'),
            ('browser-atlas', [py, 'tests/browser_round286_atlas_interactions.py'], 120, 'browser'),
            ('browser-atlas-fidelity', [py, 'tests/browser_round287_atlas_export_fidelity.py'], 120, 'browser'),
            ('browser-planar-label-fidelity', [py, 'tests/browser_round433_labels.py'], 150, 'browser'),
            ('browser-spatial-export-matrix', [py, 'tests/browser_spatial_export_matrix_audit.py'], 150, 'browser'),
            ('browser-implicit-topology', [py, 'tests/browser_round284_small_faces.py'], 120, 'browser'),
            # Cross-feature follow-on coverage: constructions, animations, locale,
            # recent 3D topology, field sync and the extended atlas soak.
            ('browser-programmatic-geometry', [py, 'tests/browser_round258_programmatic_geometry.py'], 120, 'browser'),
            ('browser-field-sync', [py, 'tests/browser_round259_field_synchronization.py'], 120, 'browser'),
            ('browser-concurrent-sliders', [py, 'tests/browser_round261_concurrent_sliders.py'], 120, 'browser'),
            ('browser-translation', [py, 'tests/browser_round263_translation.py'], 120, 'browser'),
            ('browser-recent-field-sync', [py, 'tests/browser_round279_field_sync.py'], 120, 'browser'),
            ('browser-implicit-lattice', [py, 'tests/browser_round280_implicit_lattice_zero.py'], 120, 'browser'),
            ('browser-complex-implicit', [py, 'tests/browser_round281_complex_implicit.py'], 120, 'browser'),
            ('browser-atlas-extended-soak', [py, 'tests/browser_round288_atlas_extended_soak.py'], 120, 'browser'),
            ('browser-unnamed-point-compat', [py, 'tests/browser_round289_unnamed_2d_constructor.py'], 120, 'browser'),
            # Representative archived suites absent from the previous local profile:
            # broad 2D intersection/picking, inversion invariant, dependent constructions,
            # and restricted TikZ-cd fidelity.
            ('browser-legacy-2d-sweep', [py, 'tests/browser_round69_2d_sweep.py'], 150, 'browser'),
            ('browser-inversion-glyph', [py, 'tests/browser_round57_inversion_glyph.py'], 120, 'browser'),
            ('browser-derived-geometry', [py, 'tests/browser_round51h_derived_geometry.py'], 150, 'browser'),
            ('browser-tikzcd-layout', [py, 'tests/browser_round196_layout_aware_tikz.py'], 120, 'browser'),
            ('browser-runtime-localization', [py, 'tests/browser_round174_i18n_runtime.py'], 120, 'browser'),
            ('browser-localization-properties', [py, 'tests/browser_round177_properties_i18n.py'], 120, 'browser'),
            ('browser-localization-runtime', [py, 'tests/browser_round200_runtime_translation.py'], 150, 'browser'),
            ('browser-localization-construction', [py, 'tests/browser_round201_translation_completeness.py'], 150, 'browser'),
            ('browser-tikzcd-export', [py, 'tests/browser_round187_tikzcd_export.py'], 120, 'browser'),
        ]
        # Current spatial programmable input and consolidation workflows.
        checks += [
            ('browser-r692', [py, 'tests/browser_round692_spatial_expression.py'], 150, 'browser'),
            ('browser-r693', [py, 'tests/browser_round693_spatial_sliders.py'], 150, 'browser'),
            ('browser-r694', [py, 'tests/browser_round694_spatial_derived_input.py'], 150, 'browser'),
            ('browser-r698', [py, 'tests/browser_round698_spatial_input_layout.py'], 150, 'browser'),
            ('browser-r706', [py, 'tests/browser_round706_spatial_clipboard.py'], 150, 'browser'),
            ('browser-r711', [py, 'tests/browser_round711_project_switch.py'], 150, 'browser'),
            ('browser-r720', [py, 'tests/browser_round720_point_touch.py'], 150, 'browser'),
            ('browser-r798', [py, 'tests/browser_round798_portable_mobile.py'], 150, 'browser'),
            ('browser-r801', [py, 'tests/browser_round801_mobile_algebra.py'], 150, 'browser'),
            ('browser-r804', [py, 'tests/browser_round804_mobile_viewport.py'], 150, 'browser'),
            ('browser-r807', [py, 'tests/browser_round807_mobile_typography.py'], 150, 'browser'),
            ('browser-r810', [py, 'tests/browser_round810_mobile_workflow.py'], 150, 'browser'),
            ('browser-r813', [py, 'tests/browser_round813_mobile_export.py'], 180, 'browser'),
            ('browser-r726', [py, 'tests/browser_round726_export_playback.py'], 150, 'browser'),
            ('browser-r732', [py, 'tests/browser_round732_spatial_notation.py'], 150, 'browser'),
            ('browser-r735', [py, 'tests/browser_round735_spatial_properties.py'], 150, 'browser'),
            ('browser-r738', [py, 'tests/browser_round738_spatial_label_edges.py'], 150, 'browser'),
            ('browser-r741', [py, 'tests/browser_round741_spatial_math_style.py'], 150, 'browser'),
            ('browser-r747', [py, 'tests/browser_round747_tutorial_examples.py'], 150, 'browser'),
            ('browser-r750', [py, 'tests/browser_round750_tutorial_navigation.py'], 150, 'browser'),
            ('browser-r744', [py, 'tests/browser_round744_raster_typography.py'], 150, 'browser'),
            ('browser-r651-sections', [py, 'tests/browser_round651_curved_sections.py'], 150, 'browser'),
            ('browser-r829', [py, 'tests/browser_round829_spatial_properties.py', 'tests/fixtures/spatial_properties_audit.json'], 300, 'browser'),
            ('browser-r830', [py, 'tests/browser_round830_shared_properties.py', 'tests/fixtures/spatial_properties_audit.json'], 150, 'browser'),
            ('browser-r832', [py, 'tests/browser_round832_geometry_headings.py'], 150, 'browser'),
            ('browser-r834', [py, 'tests/browser_round834_spatial_latex.py'], 150, 'browser'),
            ('browser-r836', [py, 'tests/browser_round836_coordinate_contract.py'], 150, 'browser'),
            ('browser-r837', [py, 'tests/browser_round837_shared_plot_appearance.py', 'tests/fixtures/spatial_properties_audit.json'], 150, 'browser'),
            ('browser-r848', [py, 'tests/browser_round848_measurement_labels.py'], 150, 'browser'),
            ('browser-r268-closed-fill', [py, 'tests/browser_round268_closed_fill.py'], 150, 'browser'),
            ('browser-r856', [py, 'tests/browser_round856_spatial_opacity.py'], 150, 'browser'),
            ('browser-r859', [py, 'tests/browser_round859_spatial_fill.py'], 150, 'browser'),
            ('browser-r861', [py, 'tests/browser_round861_spatial_styles.py'], 150, 'browser'),
            ('browser-planar-constraints-checkpoint156', [py, 'tests/browser_planar_constraints_checkpoint156.py'], 150, 'browser'),
            ('browser-r573', [py, 'tests/browser_round573_spatial_constraints.py'], 150, 'browser'),
            ('browser-r576', [py, 'tests/browser_round576_spatial_constraint_surfaces.py'], 150, 'browser'),
            ('browser-r656', [py, 'tests/browser_round656_spatial_snap.py'], 150, 'browser'),
            ('browser-r864', [py, 'tests/browser_round864_spatial_rigid_drag.py'], 150, 'browser'),
            ('browser-r867', [py, 'tests/browser_round867_spatial_management.py'], 150, 'browser'),
            ('browser-r868', [py, 'tests/browser_round868_spatial_group.py'], 150, 'browser'),
            ('browser-r870', [py, 'tests/browser_round870_bulk_styles.py'], 150, 'browser'),
            ('browser-r872', [py, 'tests/browser_round872_label_drag.py'], 150, 'browser'),
            ('browser-r874', [py, 'tests/browser_round874_spatial_marquee.py'], 150, 'browser'),
            ('browser-r839', [py, 'tests/browser_round839_property_parity.py'], 150, 'browser'),
            ('browser-r841', [py, 'tests/browser_round841_unified_intersections.py'], 150, 'browser'),
            ('browser-r842', [py, 'tests/browser_round842_intersection_curves.py'], 150, 'browser'),
            ('browser-r843', [py, 'tests/browser_round843_mixed_intersections.py'], 150, 'browser'),
            ('browser-r882', [py, 'tests/browser_round882_settings_contract.py'], 180, 'browser'),
            ('browser-r883', [py, 'tests/browser_round883_slider_inspector.py'], 180, 'browser'),
            ('browser-r884', [py, 'tests/browser_round884_spatial_list.py'], 180, 'browser'),
            ('browser-r885', [py, 'tests/browser_round885_spatial_lifecycle.py'], 180, 'browser'),
            ('browser-r886', [py, 'tests/browser_round886_slider_completion.py'], 180, 'browser'),
            ('browser-r889', [py, 'tests/browser_round889_spatial_shortcuts.py'], 180, 'browser'),
            ('browser-r890', [py, 'tests/browser_round890_pointer_completion.py'], 180, 'browser'),
            ('browser-r891', [py, 'tests/browser_round891_touch_marquee.py'], 180, 'browser'),
            ('browser-r892', [py, 'tests/browser_round892_spatial_sections.py'], 180, 'browser'),
            ('browser-r893', [py, 'tests/browser_round893_inspector_layout.py'], 180, 'browser'),
            ('browser-r895', [py, 'tests/browser_round895_inspector_overflow.py'], 180, 'browser'),
            ('browser-r896', [py, 'tests/browser_round896_palette_symmetry.py'], 180, 'browser'),
            ('browser-r897', [py, 'tests/browser_round897_checkbox_alignment.py'], 180, 'browser'),
            ('browser-r898', [py, 'tests/browser_round898_spatial_basic.py'], 180, 'browser'),
            ('browser-r933', [py, 'tests/browser_round933_mixed_selection.py'], 180, 'browser'),
            ('browser-r925', [py, 'tests/browser_round925_locked_inspector.py'], 180, 'browser'),
            ('browser-r916', [py, 'tests/browser_round916_chinese_ui.py'], 180, 'browser'),
            ('browser-r908', [py, 'tests/browser_round908_label_orbit.py'], 180, 'browser'),
            ('browser-r905', [py, 'tests/browser_round905_spatial_collision.py'], 180, 'browser'),
            ('browser-r904', [py, 'tests/browser_round904_label_format.py'], 180, 'browser'),
            ('browser-r899', [py, 'tests/browser_round899_spatial_search.py'], 180, 'browser'),
            ('browser-r756-sustained', [py, 'tests/browser_round756_spatial_sustained.py'], 150, 'browser'),
        ]
    return checks


# These workflows explicitly use launch_portable_browser; historical CDP/GPU
# checks remain Chromium-only. Missing engines must leave the gate incomplete.
PORTABLE_BROWSER_CHECKS = frozenset({
    'browser-ux-selection', 'browser-ux-drag', 'browser-ai-tutorial',
    'browser-polytope', 'browser-production-depth', 'browser-depth-pixels',
    'browser-localization-properties', 'browser-localization-runtime', 'browser-localization-construction',
    'browser-planar-constraints-checkpoint156',
    'browser-planar-appearance-checkpoint171',
    'browser-planar-undefined-checkpoint186',
    'browser-spatial-whole-transform',
    'browser-mixed-scene-benchmark',
    'browser-capacity-checkpoint144',
    'browser-planar-gesture-history', 'browser-transparent-plot-budget', 'browser-trash-entry-identity', 'browser-plot-control-matrix', 'browser-selection-lock-safety', 'browser-mixed-slider-clipboard', 'browser-bulk-appearance-capabilities', 'browser-spatial-transform-appearance', 'browser-spatial-clipping-audit',
    'browser-shared-ui-typography', 'browser-suggestion-typography', 'browser-toolbar-shell-matrix', 'browser-shared-toolbar-typography', 'browser-plotting-alignment', 'browser-docked-properties', 'browser-settings-groups', 'browser-show-navigation', 'browser-planar-inspector-matrix',
    'browser-r933', 'browser-r925', 'browser-r916', 'browser-r908', 'browser-r905', 'browser-r904', 'browser-r882', 'browser-r883', 'browser-r884', 'browser-r885', 'browser-r886', 'browser-r889', 'browser-r890', 'browser-r891', 'browser-r892', 'browser-r893', 'browser-r895', 'browser-r896', 'browser-r897', 'browser-r898', 'browser-r899',
    'browser-visual-dependency', 'browser-gallery-race',
    'browser-checkpoint44-cache', 'browser-checkpoint37-recovery', 'browser-export-cancellation', 'browser-r573', 'browser-r576', 'browser-r656',
    'browser-r268-closed-fill', 'browser-r856', 'browser-r859', 'browser-r861', 'browser-r864', 'browser-r867', 'browser-r868', 'browser-r870', 'browser-r872', 'browser-r874',
    'browser-r692', 'browser-r693', 'browser-r694', 'browser-r698',
    'browser-r732', 'browser-r735', 'browser-r738', 'browser-r741',
    'browser-r744', 'browser-r747', 'browser-r750', 'browser-r798',
    'browser-r829', 'browser-r830', 'browser-r832', 'browser-r834', 'browser-r839', 'browser-r848',
    'browser-r841', 'browser-r842', 'browser-r843',
    'browser-r801', 'browser-r804', 'browser-r807', 'browser-r810', 'browser-r813',
})


def compatibility_specs(profile, cases):
    if profile == 'quick':
        return []
    portable = [spec for spec in command_specs(profile, cases) if spec[0] in PORTABLE_BROWSER_CHECKS]
    if {spec[0] for spec in portable} != PORTABLE_BROWSER_CHECKS:
        raise RuntimeError('Missing required portable browser workflow')
    return [(f'{name}-{engine}', argv, timeout, kind, engine)
            for engine in ('firefox', 'webkit') for name, argv, timeout, kind in portable]


def run_compatibility_check(name, argv, timeout, kind, engine, env):
    result = run_check(name, argv, timeout, kind, dict(env, MATHILLUSTRATOR_BROWSER=engine))
    result['requestedEngine'] = engine
    if result['status'] == 'PASS':
        identities = result.get('browserIdentities', [])
        if not identities or any(actual != engine for actual, _ in identities):
            result.update(status='INCOMPLETE', reason='Missing or mismatched engine identity evidence')
        else:
            result['browserVersion'] = identities[0][1]
    return result


def check_prerequisites(kind):
    if kind == 'node' and not shutil.which('node'):
        return 'Node.js not available'
    if kind == 'browser':
        try:
            import playwright.sync_api  # noqa: F401
        except ImportError:
            return 'Python Playwright module not available'
    return None


def run_check(name, argv, timeout, kind, env, *, cwd=ROOT):
    missing = check_prerequisites(kind)
    if kind == 'browser' and (sys.flags.optimize or env.get('PYTHONOPTIMIZE', '').strip() not in ('', '0')):
        return dict(name=name, status='INCOMPLETE', reason='Python assertions may be disabled by optimization', command=argv, elapsedSeconds=0)
    if missing:
        return dict(name=name, status='INCOMPLETE', reason=missing, command=argv, elapsedSeconds=0)
    begin = time.monotonic()
    try:
        # Do not launch a shell: filenames cannot inject shell syntax.
        p = subprocess.run(argv, cwd=cwd, env=env, text=True, capture_output=True,
                           timeout=timeout, check=False)
        elapsed = round(time.monotonic() - begin, 3)
        status = 'PASS' if p.returncode == 0 else 'FAIL'
        # A verification gate must certify its own fail-closed self-tests on every run.
        # unittest's success summary is written to stderr, not stdout. Exit zero
        # alone also results from an empty/misconfigured unittest discovery.
        if status == 'PASS' and name == 'verification-self-tests':
            transcript = p.stdout + '\n' + p.stderr
            match = re.search(r'(?m)^Ran (\d+) tests? in ', transcript)
            if not match or int(match.group(1)) == 0 or not re.search(r'(?m)^OK\s*$', transcript) or re.search(r'(?m)^FAILED\b', transcript):
                status = 'INCOMPLETE'
        # Node's exit zero alone is not evidence of executed, non-skipped tests.
        if status == 'PASS' and name == 'node-regressions':
            counts = {key: re.findall(rf'^# {key} (\d+)\s*$', p.stdout, re.M) for key in ('tests', 'pass', 'fail', 'cancelled', 'skipped', 'todo')}
            if any(len(values) != 1 for values in counts.values()) or int(counts['tests'][0]) == 0:
                status = 'INCOMPLETE'
            elif any(counts[key] and int(counts[key][-1]) != 0 for key in ('fail', 'cancelled', 'skipped', 'todo')) or int(counts['tests'][-1]) != int(counts['pass'][-1]):
                status = 'INCOMPLETE'
        # An exit-zero browser subprocess with no affirmative execution report must
        # never certify coverage. Selected scripts print PASS or structured JSON
        # confirming checks; the export-fidelity script reports pageErrors plus
        # detailed comparison results instead of a generic PASS token.
        if status == 'PASS' and kind == 'browser':
            output = p.stdout
            affirmative = (bool(re.search(r'\bPASS\b|_PASS\b|\"passed\"\s*:\s*true', output))
                           or (name == 'browser-export-fidelity'
                               and '"pageErrors"' in output and '"center"' in output))
            if not affirmative:
                status = 'INCOMPLETE'
        # A missing browser executable or backend dependency means verification did not execute.
        combined = (p.stdout + '\n' + p.stderr).lower()
        if status == 'FAIL' and kind == 'browser' and any(x in combined for x in (
            'executable doesn\'t exist', 'browser executable not found',
            'no module named \'playwright\'')):
            status = 'INCOMPLETE'
        return dict(name=name, status=status, command=argv, returnCode=p.returncode,
                    elapsedSeconds=elapsed, stdoutTail=p.stdout[-5000:], stderrTail=p.stderr[-3000:],
                    browserIdentities=re.findall(r'(?m)^BROWSER_ENGINE=(\S+) VERSION=(\S+)', p.stdout) if kind == 'browser' else [])
    except subprocess.TimeoutExpired as exc:
        def captured_tail(value, limit):
            if isinstance(value, bytes):
                value = value.decode('utf-8', errors='replace')
            return (value or '')[-limit:]
        return dict(name=name, status='FAIL', command=argv, reason=f'timeout after {timeout}s',
                    elapsedSeconds=round(time.monotonic()-begin,3),
                    stdoutTail=captured_tail(exc.stdout, 5000), stderrTail=captured_tail(exc.stderr, 3000))
    except OSError as exc:
        return dict(name=name, status='INCOMPLETE', command=argv, reason=str(exc),
                    elapsedSeconds=round(time.monotonic()-begin,3))


def verify_hosted_assets(request, url, manifest):
    """Compare deployed bytes to the locally trusted manifest, not a remote claim."""
    base = urljoin(url, './')
    failures = []
    for path, expected in manifest['files'].items():
        # Match the versioned browser request for code/styles; check other assets
        # at their ordinary URLs, as used by the application.
        asset = urljoin(base, quote(path, safe='/'))
        if path.endswith(('.mjs', '.js', '.css')):
            asset += '?cut=' + manifest['release']
        try:
            response = request.get(asset, timeout=15000, max_redirects=0)
            try:
                if response.status != 200:
                    failures.append(f'{path}: HTTP {response.status}')
                elif hashlib.sha256(response.body()).hexdigest() != expected:
                    failures.append(f'{path}: SHA256 mismatch')
                elif path.endswith(('.mjs', '.js', '.css')):
                    mime = response.headers.get('content-type', '').split(';')[0].strip().lower()
                    allowed = {'text/css'} if path.endswith('.css') else {'text/javascript', 'application/javascript', 'application/ecmascript', 'text/ecmascript', 'application/x-javascript'}
                    if mime not in allowed:
                        failures.append(f'{path}: invalid MIME {mime!r}')
            finally:
                response.dispose()
        except Exception as exc:
            failures.append(f'{path}: {exc}')
    return failures


def hosted_check(url):
    """Verify deployed app actually initializes; never claim hosted validation without URL."""
    if not url:
        return dict(name='hosted-smoke', status='INCOMPLETE', reason='--hosted-url required for release certification')
    if not url.startswith('https://'):
        return dict(name='hosted-smoke', status='FAIL', reason='Hosted URL must use HTTPS')
    try:
        from playwright.sync_api import sync_playwright
        begin = time.monotonic()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(headless=True, args=['--no-sandbox'])
            try:
                page = browser.new_page()
                errors = []
                manifest = json.loads((ROOT / 'release-manifest.json').read_text(encoding='utf8'))
                failures = verify_hosted_assets(page.request, url, manifest)
                if failures:
                    raise AssertionError('Deployment integrity: ' + '; '.join(failures))
                page.on('requestfailed', lambda req: errors.append(req.url + ': ' + str(req.failure)))
                page.on('response', lambda res: errors.append(f'{res.status}: {res.url}') if res.status >= 400 else None)
                page.on('pageerror', lambda exc: errors.append(str(exc)))
                response = page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.locator('#basic-tools button[data-tool-choice]').first.wait_for(state='attached', timeout=20000)
                page.locator('#command').wait_for(state='visible', timeout=20000)
                page.wait_for_timeout(4500)
                if page.locator('#mathillustrator-startup-error').count():
                    raise AssertionError('Startup error banner visible')
                if not response or response.status != 200 or errors:
                    raise AssertionError(f'HTTP {response.status if response else "none"}; JS errors {errors}')
                if hashlib.sha256(response.body()).hexdigest() != manifest['files']['index.html']:
                    raise AssertionError('Hosted entry page SHA256 mismatch')
                return dict(name='hosted-smoke', status='PASS', url=url,
                            elapsedSeconds=round(time.monotonic()-begin,3))
            finally:
                browser.close()
    except ImportError:
        return dict(name='hosted-smoke', status='INCOMPLETE', reason='Playwright unavailable')
    except Exception as exc:
        return dict(name='hosted-smoke', status='FAIL', reason=str(exc))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--profile', choices=('quick', 'local', 'release'), default='quick')
    parser.add_argument('--cases', type=int, default=None, help='Trials per mathematical family; local/release default 10000')
    parser.add_argument('--hosted-url', default=None, help='Required with --profile release')
    parser.add_argument('--output', type=Path, default=DEFAULT_OUTPUT)
    parser.add_argument('--node-timeout', type=int, default=900, help='Maximum seconds for the complete Node regression (default 900)')
    args = parser.parse_args()
    if args.node_timeout < 1:
        parser.error('--node-timeout must be positive')
    cases = args.cases if args.cases is not None else (1200 if args.profile == 'quick' else 10000)
    if not 1 <= cases <= 100000:
        parser.error('--cases must be 1..100000')
    if args.profile in ('local', 'release') and cases < 10000:
        parser.error('local/release profiles require at least 10000 cases per family; use quick for smaller debugging runs')
    env = os.environ.copy()
    # Explicit, configurable responsiveness limits rather than the old 10-second defaults.
    env.setdefault('MI_PERF_P95_MS', '1500')
    env.setdefault('MI_BROWSER_IMPORT_P95_MS', '2000')
    results = [validate_baseline_inventory()]
    print(f"[{args.profile}] baseline-inventory: {results[0]['status']}", flush=True)
    for name, argv, timeout, kind in command_specs(args.profile, cases):
        if name == 'node-regressions':
            timeout = args.node_timeout
            # Glob expansion without a shell, portable on Windows and Unix.
            files = sorted((ROOT/'tests').glob('*.test.mjs'))
            argv = [argv[0], '--test', '--test-concurrency=2'] + [str(p.relative_to(ROOT)) for p in files]
        print(f'[{args.profile}] {name} ...', flush=True)
        if kind == 'browser' and name in PORTABLE_BROWSER_CHECKS:
            res = run_compatibility_check(name, argv, timeout, kind, 'chromium', env)
        else:
            res = run_check(name, argv, timeout, kind, dict(env, MATHILLUSTRATOR_BROWSER='chromium') if kind == 'browser' else env)
        results.append(res)
        print(f"  {res['status']} ({res.get('elapsedSeconds',0)}s)", flush=True)
    for name, argv, timeout, kind, engine in compatibility_specs(args.profile, cases):
        print(f'[{args.profile}] {name} ...', flush=True)
        res = run_compatibility_check(name, argv, timeout, kind, engine, env)
        results.append(res)
        print(f"  {res['status']} ({res.get('elapsedSeconds',0)}s)", flush=True)
    if args.profile == 'release':
        res = hosted_check(args.hosted_url)
        results.append(res)
        print(f"[release] hosted-smoke: {res['status']}", flush=True)
    # Validate the catalog against tests executed *this run*. File presence alone
    # is never accepted as browser or performance evidence.
    evidence_path = args.output.with_name(args.output.stem + '_evidence.json')
    evidence_path.parent.mkdir(parents=True, exist_ok=True)
    evidence_path.write_text(json.dumps({'schemaVersion': 1, 'checks': results}), encoding='utf8')
    node = shutil.which('node') or 'node'
    catalog_only = args.profile == 'quick'
    mode_arg = '--catalog-only' if catalog_only else f'--evidence-file={evidence_path}'
    coverage = run_check('coverage-catalog' if catalog_only else 'coverage-evidence', [node, 'tests/verification/report_coverage.mjs', mode_arg], 60, 'node', env)
    # Reporter exits 2 when evidence is missing, unlike a property/assertion failure.
    if coverage.get('returnCode') == 2:
        coverage['status'] = 'INCOMPLETE'
    results.append(coverage)
    print(f"[verify] {coverage['name']}: {coverage['status']}", flush=True)
    status = ('FAIL' if any(r['status']=='FAIL' for r in results) else
              'INCOMPLETE' if any(r['status']=='INCOMPLETE' for r in results) else 'PASS')
    data = {
        'schemaVersion': 1, 'profile': args.profile,
        'generatedUtc': dt.datetime.now(dt.timezone.utc).isoformat(),
        'status': status, 'releaseCertified': status == 'PASS' and args.profile == 'release',
        'scope': 'scoped 28-operation catalog; not exhaustive application feature coverage',
        'coverageEvidenceExecuted': not catalog_only,
        'testInventory': {
            'nodeModules': len(list((ROOT/'tests').glob('*.test.mjs'))),
            'pythonModules': len(list((ROOT/'tests').rglob('*.py'))),
            'browserScripts': len(list((ROOT/'tests').glob('browser_*.py'))),
            'pendingFixtures': len(list((ROOT/'tests').glob('*.pending.*'))),
            'selectedBrowserChecks': sum(kind == 'browser' for _, _, _, kind in command_specs(args.profile, cases)) + len(compatibility_specs(args.profile, cases)),
        },
        'seed': 1511506142, 'casesPerFamily': cases,
        'performanceBudgetsMs': {'nodeP95': float(env['MI_PERF_P95_MS']),
                                 'browserImportMaxOfThree': float(env['MI_BROWSER_IMPORT_P95_MS'])},
        'checks': results,
        'counts': {s:sum(r['status']==s for r in results) for s in ('PASS','FAIL','INCOMPLETE')}
    }
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(data, indent=2)+'\n', encoding='utf8')
    print(f"RESULT {status}; report: {args.output}", flush=True)
    return {'PASS':0, 'FAIL':1, 'INCOMPLETE':2}[status]


if __name__ == '__main__':
    sys.exit(main())
