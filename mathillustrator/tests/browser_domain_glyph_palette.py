"""Approved six-sector palette is identical in both dimensions and themes."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

COLORS = ['#D84A4A', '#D79A00', '#3BAA5C', '#1F9FA0', '#4B78D9', '#B54FC8']
with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.set_content(inline_html(), wait_until='load')
        expected = None
        for theme in ('light', 'dark'):
            if page.locator('html').get_attribute('data-theme') != theme:
                page.locator('#header-theme').click()
            assert page.locator('html').get_attribute('data-theme') == theme
            for spatial, mode in ((False, 'domainColoring'), (True, 'domain3d')):
                page.locator('#scene3d-enable').set_checked(spatial)
                page.locator('#plot-mode').select_option(mode)
                svg = page.locator('#plot-mode-preview svg')
                assert svg.locator('path').evaluate_all('els => els.map(e => e.getAttribute("fill"))') == COLORS
                assert svg.locator('circle').count() == 2
                markup = svg.inner_html()
                if expected is None:
                    expected = markup
                assert markup == expected
        print('Domain Coloring palette: four theme/dimension combinations verified')
    finally:
        browser.close()
