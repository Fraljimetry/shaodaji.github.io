"""AI tutorial workflow. Default: local HTTP; --inline: isolated browser, mocked clipboard."""
import argparse
import json
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser

ROOT = Path(__file__).resolve().parents[1]


@contextmanager
def origin_for(inline):
    if inline:
        yield None
        return
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT))) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f'http://127.0.0.1:{server.server_port}'
        finally:
            server.shutdown()
            thread.join()


def run(inline):
    print('MODE=' + ('inline/mock clipboard; links checked on disk' if inline else 'local HTTP'), flush=True)
    with origin_for(inline) as origin, sync_playwright() as pw:
        browser = launch_portable_browser(pw)
        try:
            for width in (320, 390, 1440):
                context = browser.new_context(viewport={'width': width, 'height': 900}, accept_downloads=True)
                try:
                    if not inline and browser.browser_type.name == 'chromium':
                        context.grant_permissions(['clipboard-read', 'clipboard-write'], origin=origin)
                    page = context.new_page()
                    errors = []
                    page.on('pageerror', lambda e: errors.append(str(e)))
                    if inline:
                        page.set_content((ROOT/'tutorial.html').read_text(encoding='utf-8'), wait_until='domcontentloaded')
                    else:
                        page.goto(origin+'/tutorial.html', wait_until='domcontentloaded', timeout=10000)
                    page.add_style_tag(content='html {scroll-behavior:auto!important}')
                    for lang in ('en', 'zh'):
                        if page.locator('html').get_attribute('data-lang') != lang:
                            page.locator('#lang-switch').click()
                        page.locator('.nav a[href="#ai-project"]').click()
                        field = page.locator(f'#ai-prompt-{lang}')
                        expect(field).to_be_visible()
                        assert field.input_value().count('https://shaodaji.cc/mathillustrator/') == 3
                        assert field.input_value().endswith(']')
                        example = next(line for line in field.input_value().splitlines() if line.startswith('{"format":'))
                        assert json.loads(example) == json.loads((ROOT/'examples/ai-project-minimal.json').read_text())
                        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
                        button = page.locator(f'[data-ai-copy="{lang}"]')
                        if inline or browser.browser_type.name != 'chromium':
                            page.evaluate("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>{window.__copiedPrompt=t}}})")
                        button.click()
                        expect(page.locator(f'#ai-copy-status-{lang}')).to_have_text('Copied.' if lang == 'en' else '已复制。')
                        copied = page.evaluate('window.__copiedPrompt' if inline or browser.browser_type.name != 'chromium' else 'navigator.clipboard.readText()')
                        assert copied == field.input_value()
                        page.evaluate("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new Error('denied'))}})")
                        button.click()
                        expect(page.locator(f'#ai-copy-status-{lang}')).to_have_text('Prompt selected; copy it manually.' if lang == 'en' else '提示词已选中，请手动复制。')
                        assert field.evaluate('el=>el.selectionStart===0 && el.selectionEnd===el.value.length')
                        page.evaluate('delete navigator.clipboard')
                        print(f'Checked prompt and copy handling: {width}px {lang}', flush=True)
                    for path in ('examples/ai-project-reference.json', 'examples/ai-project-minimal.json', 'docs/schemas/project-v1.schema.json', 'docs/reference/ai-project-reference.md'):
                        link = page.locator(f'#ai-project a[href="{path}"]:visible')
                        expect(link).to_be_visible()
                        assert link.get_attribute('download') is not None
                        expected = (ROOT/path).read_bytes()
                        if not inline:
                            with page.expect_download() as pending:
                                link.click()
                            assert pending.value.path().read_bytes() == expected
                        elif path.endswith('.json'):
                            json.loads(expected)
                        else:
                            assert b'MathIllustrator native JSON' in expected
                    assert not errors, errors
                    if width == 1440:
                        reference = (ROOT/'examples/ai-project-reference.json').read_bytes()
                        page.on('dialog', lambda d: d.accept())
                        if inline:
                            page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
                        else:
                            page.goto(origin+'/index.html', wait_until='load', timeout=20000)
                        page.wait_for_function("typeof window.MathJax?.tex2svg==='function'")
                        page.locator('#open-file').set_input_files({'name':'reference.json','mimeType':'application/json','buffer':reference})
                        expect(page.locator('#objects .object[data-id="o5"]')).to_be_visible(timeout=10000)
                        expect(page.locator('svg.point-display-label[aria-label="A"]')).to_have_count(1)
                        page.locator('#scene3d-enable').check()
                        expect(page.locator('#objects-3d [data-spatial-id]')).to_have_count(7, timeout=10000)
                        expect(page.locator('[data-geometry3d-label="g1"]')).to_have_count(1)
                        if inline:
                            doc = json.loads(page.evaluate('window.__round36Snapshot()'))
                            assert len(doc['objects']) == 9 and len(doc['scene3d']['geometry']) == 7 and len(doc['algebra']['sliders']) == 1
                        # Exercise the actual Save action and reopen the downloaded bytes.
                        with page.expect_download(timeout=10000) as pending:
                            page.locator('#save').click()
                        saved = pending.value.path().read_bytes()
                        restored = json.loads(saved)
                        assert len(restored['objects']) == 9
                        assert len(restored['scene3d']['geometry']) == 7
                        assert len(restored['algebra']['sliders']) == 1
                        page.locator('#open-file').set_input_files({'name':'saved.json','mimeType':'application/json','buffer':saved})
                        expect(page.locator('#objects-3d [data-spatial-id]')).to_have_count(7)
                        if inline:
                            reopened = json.loads(page.evaluate('window.__round36Snapshot()'))
                            for key in ('objects', 'algebra'):
                                assert reopened[key] == restored[key], key
                            assert reopened['scene3d']['geometry'] == restored['scene3d']['geometry']
                        print('Native project imported, saved and reopened; 2D/3D labels displayed', flush=True)
                        minimal = (ROOT/'examples/ai-project-minimal.json').read_bytes()
                        page.locator('#open-file').set_input_files({'name':'minimal.json','mimeType':'application/json','buffer':minimal})
                        expect(page.locator('#objects .object[data-id="o3"]')).to_be_visible(timeout=10000)
                        expect(page.locator('#objects .object[data-id="o5"]')).to_have_count(0)
                        page.locator('#scene3d-enable').check()
                        expect(page.locator('#objects-3d [data-spatial-id]')).to_have_count(1)
                        expect(page.locator('[data-geometry3d-label="g4"]')).to_have_count(1)
                        print('Minimal project imported in both dimensions', flush=True)
                        assert not errors, errors
                finally:
                    context.close()
        finally:
            browser.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--inline', action='store_true')
    run(parser.parse_args().inline)
