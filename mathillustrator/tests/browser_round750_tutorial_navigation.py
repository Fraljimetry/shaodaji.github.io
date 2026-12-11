"""Check bilingual tutorial navigation and code block containment at narrow widths."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import launch_portable_browser

html = (Path(__file__).resolve().parents[1] / 'tutorial.html').read_text(encoding='utf-8')
with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        for width in (320, 390, 1440):
            page = browser.new_page(viewport={'width': width, 'height': 900})
            try:
                page.set_content(html, wait_until='domcontentloaded')
                page.add_style_tag(content="html { scroll-behavior: auto !important; }")
                for lang in ('en', 'zh'):
                    if page.locator('html').get_attribute('data-lang') != lang:
                        page.locator('#lang-switch').click()
                    assert page.locator('html').get_attribute('data-lang') == lang
                    for target in ('geometry', 'spatial-geometry', 'algebra', 'settings'):
                        page.locator(f'.nav a[href="#{target}"]').click()
                        assert page.locator(f'#{target}').is_visible()
                    # The guide contains nine construction example blocks per language.
                    assert page.locator('pre:visible').count() == 9
                    bounds = page.locator('pre:visible').evaluate_all('ns => ns.map(e => [e.getBoundingClientRect().left,e.getBoundingClientRect().right])')
                    assert all(a >= -1 and b <= width+1 for a,b in bounds), (width,lang,bounds)
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (width,lang)
                    print(f'PASS {width}px {lang}: navigation and code block containment')
            finally:
                page.close()
    finally:
        browser.close()
