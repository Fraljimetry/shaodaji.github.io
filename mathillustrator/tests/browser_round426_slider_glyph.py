"""Verify the actual slider toolbar glyph in desktop and narrow viewports."""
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
            icon = page.locator('[data-tool-choice="slider"] svg')
            assert icon.count() == 1
            actual = icon.evaluate('''svg => ({path:svg.querySelector('path').getAttribute('d'), circles:[...svg.querySelectorAll('circle')].map(c=>[c.getAttribute('cx'),c.getAttribute('cy'),c.getAttribute('r'),getComputedStyle(c).fill])})''')
            assert actual == {'path':'M3 12H7M13 12H21','circles':[['10','12','3','none']]}, actual
            assert not errors, errors
            print(f'Slider glyph verified at {width}px', flush=True)
            page.close()
    finally:
        browser.close()
