"""Check approved glyphs at desktop and phone widths."""
import os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM', '/usr/bin/chromium'), headless=True, args=['--no-sandbox'])
    try:
        for width in (1440, 390):
            page = browser.new_page(viewport={'width': width, 'height': 900}, has_touch=width < 500)
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.set_content(inline_html(), wait_until='load')
            foot = page.locator('[data-tool-choice="perpendicularFoot"] svg')
            assert foot.locator('path').get_attribute('d') == 'M3 19H21M12 3V19M12 15H16V19'
            assert foot.locator('circle').get_attribute('cx') == '12'
            if not page.locator('#plot-mode').is_visible():
                page.locator('#left-collapse').click()
            page.locator('#plot-mode').select_option('implicit')
            assert page.locator('#plot-mode-preview path').get_attribute('d') == 'M12 12C-2 -5 -2 29 12 12C26 -5 26 29 12 12Z'
            page.locator('#plot-mode').select_option('vectorField')
            assert page.locator('#plot-mode-preview g').count() == 8
            assert not errors, errors
            print(f'Approved glyphs verified at {width}px', flush=True)
            page.close()
    finally:
        browser.close()
