"""Verify the actual angle glyphs in desktop and narrow viewports."""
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
            icons = []
            for name in ('angle', 'fixedAngle'):
                icon = page.locator(f'[data-tool-choice="{name}"] svg')
                assert icon.count() == 1, name
                icons.append(icon.evaluate("""svg => ({paths:[...svg.querySelectorAll('path')].map(p=>p.getAttribute('d')), dots:[...svg.querySelectorAll('circle')].map(c=>c.outerHTML)})"""))
            a, b = icons
            assert len(a['paths']) == 2 and len(b['paths']) == 3, icons
            assert a['paths'] == b['paths'][:2] and a['dots'] == b['dots'], icons
            assert 'A10 10 0 0 1 18.5 19' in b['paths'][2], icons
            assert not errors, errors
            print(f'Angle glyphs verified at {width}px', flush=True)
            page.close()
    finally:
        browser.close()
