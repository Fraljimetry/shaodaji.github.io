"""Verify approved glyphs in the rendered geometry palette."""
import os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM', '/usr/bin/chromium'), headless=True, args=['--no-sandbox'])
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(inline_html(), wait_until='load')
        for name, path, expected in [('rectangle', 'M4 6H20V18H4Z', [[4,6],[20,6],[20,18],[4,18]]), ('parallelogram', 'M3 18L16 18L21 6L8 6Z', [[3,18],[16,18],[21,6],[8,6]])]:
            icon = page.locator(f'[data-tool-choice="{name}"] svg')
            assert icon.count() == 1, name
            actual = icon.evaluate('''svg => ({path:svg.querySelector('path').getAttribute('d'), points:[...svg.querySelectorAll('circle')].map(c=>({xy:[+c.getAttribute('cx'),+c.getAttribute('cy')],r:+c.getAttribute('r'),stroke:getComputedStyle(c).stroke,diameter:c.getBBox().width}))})''')
            assert actual['path'] == path, actual
            assert [p['xy'] for p in actual['points']] == expected, actual
            assert all(p['r'] == 2.8 and p['stroke'] == 'none' and abs(p['diameter']-5.6)<.01 for p in actual['points']), actual
            print(f'{name}: 4 correct uniform vertex markers', flush=True)
        assert not errors, errors
    finally:
        browser.close()
