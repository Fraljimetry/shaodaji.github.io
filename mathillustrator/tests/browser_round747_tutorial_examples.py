"""Execute the public tutorial's spatial examples in the actual editor."""
import json
import re
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

html = (Path(__file__).resolve().parents[1] / 'tutorial.html').read_text(encoding='utf-8')
examples = dict(re.findall(r'<pre data-spatial-example="([^"]+)"><code>(.*?)</code></pre>', html, re.S))
with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        for name, commands in examples.items():
            page = browser.new_page(viewport={'width': 1440, 'height': 900})
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            try:
                page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
                page.locator('#scene3d-enable').check()
                algebra = page.locator('#unified-algebra-input')
                for command in commands.splitlines():
                    algebra.fill(command)
                    algebra.press('Enter')
                state = json.loads(page.evaluate('window.__round36Snapshot()'))
                names = {o['name'] for o in state['scene3d']['geometry']} | {o['name'] for o in state.get('algebra', {}).get('sliders', []) }
                assert names == {c.split('=',1)[0] for c in commands.splitlines()}, (name, names)
                assert not errors, errors
                print(f'PASS: tutorial {name} ({len(commands.splitlines())} commands)')
            finally:
                page.close()
    finally:
        browser.close()
