"""Verify refined axial-reflection and pyramid glyphs."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        page.set_content(inline_html(), wait_until="load")
        page.locator('#scene3d-enable').check()

        axial = page.locator('[data-spatial-tool="axialReflection"] svg path').first.get_attribute('d')
        assert axial == 'M12 1V23M4 11C7 4 17 4 20 11M16.9 8.6L20 11L16.6 12.9', axial

        pyramid = page.locator('[data-spatial-tool="pyramid"] svg path').first.get_attribute('d')
        assert pyramid == 'M4 17L9 12L20 16L15 21ZM12 2L4 17M12 2L9 12M12 2L20 16M12 2L15 21', pyramid

        print('Round 828 glyph refinements verified')
    finally:
        browser.close()
