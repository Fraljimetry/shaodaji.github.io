"""Shared setup for rendered toolbar glyph checks."""
import os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html


def check_glyphs(check, widths=(1440, 390), *, touch=False):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM', '/usr/bin/chromium'), headless=True, args=['--no-sandbox'])
        try:
            for width in widths:
                page = browser.new_page(viewport={'width': width, 'height': 900}, has_touch=touch and width < 500)
                errors = []
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.set_content(inline_html(), wait_until='load')
                check(page, width, errors)
                page.close()
        finally:
            browser.close()


def check_vertex_markers(page, name, path, expected):
    icon = page.locator(f'[data-tool-choice="{name}"] svg')
    assert icon.count() == 1, name
    actual = icon.evaluate('''svg => ({path:svg.querySelector('path').getAttribute('d'), points:[...svg.querySelectorAll('circle')].map(c=>({xy:[+c.getAttribute('cx'),+c.getAttribute('cy')],r:+c.getAttribute('r'),stroke:getComputedStyle(c).stroke,diameter:c.getBBox().width}))})''')
    assert actual['path'] == path, actual
    assert [p['xy'] for p in actual['points']] == expected, actual
    assert all(p['r'] == 2.8 and p['stroke'] == 'none' and abs(p['diameter']-5.6)<.01 for p in actual['points']), actual
