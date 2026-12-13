"""Long formula editing must not expand the Properties panel."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        for width in (1440, 768, 390, 320):
            page = browser.new_page(viewport={'width': width, 'height': 900})
            errors = []
            page.on('pageerror', lambda exc: errors.append(str(exc)))
            page.set_content(inline_html(expose_state=True), wait_until='load', timeout=45000)
            if width < 700:
                page.locator('#left-collapse').click()
            page.locator('#plot-mode').select_option('function')
            page.locator('#command').fill('sin(x)')
            page.locator('#command').press('Enter')
            field = page.locator('#properties > label.formula-expression-field input').first
            expr = '+'.join(f'sin({i}*x)/{i}' for i in range(1, 13))
            field.fill(expr)
            assert field.input_value() == expr
            assert field.evaluate('''e=>{const r=e.getBoundingClientRect(),p=e.closest('#properties').getBoundingClientRect();return r.left>=p.left-1&&r.right<=p.right+1}''')
            field.press('Enter')
            assert field.input_value().replace(' ','') == expr
            assert not errors, errors
            print('PASS LONG_FORMULA', width, len(expr), flush=True)
            page.close()
    finally:
        browser.close()
