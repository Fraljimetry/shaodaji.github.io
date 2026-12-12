"""Check mode-specific mathematical accessible names, in both dimensions/locales."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

MODES = [
    {'function': None, 'parametric': ['x(t) =', 'y(t) ='], 'implicit': ['F(x, y) ='], 'vectorField': ['X(x, y) =', 'Y(x, y) ='], 'domainColoring': ['F(z) =']},
    {'surface3d': ['f(x, y) ='], 'parametric3d': ['x(u, v) =', 'y(u, v) =', 'z(u, v) ='], 'parametricCurve3d': ['x(t) =', 'y(t) =', 'z(t) ='], 'implicit3d': ['F(x, y, z) ='], 'vector3d': ['X(x, y, z) =', 'Y(x, y, z) =', 'Z(x, y, z) ='], 'domain3d': ['F(z) =']},
]
with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        for width in (1440, 390):
            page = browser.new_page(viewport={'width': width, 'height': 900})
            page.set_default_timeout(5000)
            errors = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.set_content(inline_html(), wait_until='load')
            for language in ('en', 'zh'):
                page.locator('#ui-language').select_option(language)
                for three, modes in enumerate(MODES):
                    if width < 700 and page.locator('#left-collapse').get_attribute('aria-expanded') == 'true':
                        page.locator('#left-collapse').click()
                    if not page.locator('#scene3d-enable').is_visible():
                        page.locator('#right-collapse').click()
                    page.locator('#scene3d-enable').set_checked(bool(three))
                    if width < 700 and page.locator('#right-collapse').get_attribute('aria-expanded') == 'true':
                        page.locator('#right-collapse').click()
                    if not page.locator('#plot-mode').is_visible():
                        page.locator('#left-collapse').click()
                    for mode, expected in modes.items():
                        page.locator('#plot-mode').select_option(mode)
                        if expected is None:
                            expected = ['Function or construction command' if language == 'en' else '函数表达式或构造命令']
                        actual = page.locator('#plot-inputs input:not([hidden])').evaluate_all('(els)=>els.map(e=>e.getAttribute("aria-label"))')
                        assert actual == expected, (width, language, mode, actual, expected)
            assert not errors, errors
            page.close()
            print('Mode-specific accessible names verified:', width)
    finally:
        browser.close()
