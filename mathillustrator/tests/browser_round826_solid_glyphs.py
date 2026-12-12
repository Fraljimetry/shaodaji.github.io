"""Verify approved solid glyphs and analytic sphere intersection projection."""
import math
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.set_content(inline_html(), wait_until='load')
        page.locator('#scene3d-enable').check()
        def glyph(name):
            return page.locator(f'[data-spatial-tool="{name}"] svg')
        for name in ('tetrahedron', 'cuboid', 'prism', 'pyramid', 'cylinder', 'cone'):
            assert glyph(name).locator('circle[fill="currentColor"]').count() == 0, name
        assert page.locator('[data-spatial-tool="angleMeasurement"] span').inner_text() == 'Angle'
        ellipse = glyph('sphereSphereCircle').locator('ellipse')
        rx, ry = (float(ellipse.get_attribute(k)) for k in ('rx', 'ry'))
        assert math.isclose(rx / ry, .5)
        assert math.isclose(ry**2 + 7**2 / (4 * (1 - (rx/ry)**2)), 8**2)
        assert glyph('tetrahedron').locator('path').last.get_attribute('d').endswith('M12 2V23')
        assert glyph('prism').locator('path').last.get_attribute('d').endswith('M12 10V23')
        assert glyph('reflection').locator('circle[fill="currentColor"]').count() == 2
        print('Round 826: solid markers, front ridges, angle label and sphere projection verified')
    finally:
        browser.close()
