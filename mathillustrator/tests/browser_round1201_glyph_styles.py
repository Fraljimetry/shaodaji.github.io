from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.set_content(inline_html(), wait_until='load')
        def planar(name):
            return page.locator(f'[data-tool-choice="{name}"] svg').first
        def spatial(name):
            return page.locator(f'[data-spatial-tool="{name}"] svg').first
        for name in ('reflection', 'rotation', 'dilation', 'circleInversion'):
            assert planar(name).locator('path[opacity=".65"]').count() == 1, name
            assert planar(name).locator('[stroke-dasharray]').count() == 0, name
        center = planar('triangleCenter')
        assert center.locator('circle[fill="currentColor"][r="2.8"]').count() == 4
        assert center.locator('path[opacity=".35"]').count() == 1
        page.locator('#scene3d-enable').check()
        for name in ('sphere', 'tetrahedron', 'cuboid', 'prism', 'cylinder', 'cone'):
            assert spatial(name).locator('path[opacity=".35"]').count() == 1, name
        assert spatial('normalPlane').locator('path[stroke-width="2.5"]').get_attribute('d') == 'M12 3V16.6'
        assert spatial('normalPlane').locator('path[fill-opacity][opacity=".35"]').count() == 1
        assert spatial('triangleCenter').locator('circle[fill="currentColor"][r="2.8"]').count() == 4
        print('Round 1201 glyph styles verified')
    finally:
        browser.close()
