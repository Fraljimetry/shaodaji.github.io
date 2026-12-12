"""Check shared foot emphasis and spatial plane/section styling."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.set_content(inline_html(), wait_until='load')
        planar = page.locator('[data-tool-choice="perpendicularFoot"] svg').first
        assert planar.locator('path[opacity=".35"]').count() == 3
        assert planar.locator('circle[cx="12"][cy="3"][r="2.8"][opacity=".35"]').count() == 1
        assert planar.locator('circle[cx="12"][cy="19"][r="2.8"]:not([opacity])').count() == 1
        body = planar.inner_html()
        page.locator('#scene3d-enable').check()
        def spatial(name):
            return page.locator(f'[data-spatial-tool="{name}"] svg').first
        assert spatial('perpendicularFoot').inner_html() == body
        for name in ('plane', 'tangentPlane', 'parallelPlane', 'perpendicularPlane'):
            assert spatial(name).locator('path[fill="currentColor"][fill-opacity=".23"]:not([opacity])').count() == 1, name
        paths = spatial('crossSection').locator('path')
        assert paths.count() == 3
        assert paths.nth(0).get_attribute('opacity') == '.35'
        assert paths.nth(1).get_attribute('opacity') == '.35'
        assert paths.nth(2).get_attribute('opacity') is None
        assert paths.nth(2).get_attribute('fill-opacity') == '.35'
        assert paths.nth(2).get_attribute('stroke-width') == '1.6'
        print('Round 1202 glyph styles verified')
    finally:
        browser.close()
