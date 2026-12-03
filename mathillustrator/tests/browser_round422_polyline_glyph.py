"""Check the approved polyline glyph in the actual toolbar."""
import os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM', '/usr/bin/chromium'), headless=True, args=['--no-sandbox'])
    try:
        for width in (1440, 390):
            page = browser.new_page(viewport={'width': width, 'height': 900})
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.set_content(inline_html(), wait_until='load')
            if width == 390:
                page.locator("#right-collapse").click()
            icon = page.locator('[data-tool-choice="polyline"] svg')
            assert icon.count() == 1
            actual = icon.evaluate('''svg => ({path:svg.querySelector('path').getAttribute('d'), points:[...svg.querySelectorAll('circle')].map(c=>({xy:[+c.getAttribute('cx'),+c.getAttribute('cy')],r:+c.getAttribute('r'),stroke:getComputedStyle(c).stroke,diameter:c.getBBox().width}))})''')
            assert actual['path'] == 'M3 18L9 6L15 18L21 6', actual
            assert [p['xy'] for p in actual['points']] == [[3,18],[9,6],[15,18],[21,6]], actual
            assert all(p['r'] == 2.8 and p['stroke'] == 'none' and abs(p['diameter']-5.6)<.01 for p in actual['points']), actual
            assert not errors, errors
            print(f'Polyline glyph verified at {width}px', flush=True)
            page.close()
    finally:
        browser.close()
