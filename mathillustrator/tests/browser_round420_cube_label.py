"""Cube label, reversible localization, checkbox state and mesh default."""
import json
import os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html


def run():
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM', '/usr/bin/chromium'), args=['--no-sandbox'])
        try:
            for width in (1440, 390):
                page = browser.new_page(viewport={'width': width, 'height': 900})
                errors = []
                page.on('pageerror', lambda error: errors.append(str(error)))
                page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
                page.locator('#scene3d-enable').evaluate('el => el.click()')
                cube = page.locator('#scene3d-cube')
                label = page.locator('label:has(> #scene3d-cube)')
                state = lambda: json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['options']
                assert label.text_content().strip() == 'Cube'
                assert cube.is_checked() and state()['cube'] is True
                assert not page.locator('#scene3d-mesh').is_checked()
                assert state()['mesh'] is False and state()['lighting'] is True
                label.evaluate('el => el.click()')
                assert not cube.is_checked() and state()['cube'] is False
                page.locator('#ui-language').select_option('zh')
                assert label.text_content().strip() == '立方体'
                assert not cube.is_checked() and state()['cube'] is False
                label.evaluate('el => el.click()')
                assert cube.is_checked() and state()['cube'] is True
                page.locator('#ui-language').select_option('en')
                assert label.text_content().strip() == 'Cube'
                assert cube.is_checked() and state()['cube'] is True
                assert state()['mesh'] is False and state()['lighting'] is True
                assert not errors, errors
                print(f'Cube label/localization/toggle/mesh default verified at {width}px', flush=True)
                page.close()
        finally:
            browser.close()


if __name__ == '__main__':
    run()
