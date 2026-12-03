"""Check the approved closed spline glyph in the actual toolbar."""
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
            icon = page.locator('[data-tool-choice="closedSpline"] svg')
            assert icon.count() == 1
            actual = icon.evaluate('''svg => ({path:svg.querySelector('path').getAttribute('d'), points:[...svg.querySelectorAll('circle')].map(c=>({xy:[+c.getAttribute('cx'),+c.getAttribute('cy')],r:+c.getAttribute('r'),stroke:getComputedStyle(c).stroke,diameter:c.getBBox().width}))})''')
            assert actual['path'] == 'M12 4 C16 4 21 14 20 18 C19 22 5 22 4 18 C3 14 8 4 12 4 Z', actual
            assert [p['xy'] for p in actual['points']] == [[12,4],[20,18],[4,18]], actual
            assert all(p['r'] == 2.8 and p['stroke'] == 'none' and abs(p['diameter']-5.6)<.01 for p in actual['points']), actual
            assert not errors, errors
            print(f'Closed spline glyph verified at {width}px', flush=True)
            page.close()
    finally:
        browser.close()
