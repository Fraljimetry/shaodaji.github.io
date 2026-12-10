"""3D settings grouping, localization, control visibility and narrow layout."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(),wait_until='load')
        assert not page.locator('#settings-3d').is_visible()
        page.locator('#scene3d-enable').check()
        groups=page.locator('#settings-3d .spatial-settings-subsection')
        assert groups.count()==3
        for w,h in ((1440,900),(390,844),(320,640),(844,390)):
            page.set_viewport_size({'width':w,'height':h})
            if not page.locator('#scene3d-projection').is_visible():
                page.locator('#right-collapse').click()
            for lang,headings in [('en',['View','Rendering','Appearance & export']),('zh',['视图','渲染','外观与导出'])]:
                page.locator('#ui-language').select_option(lang)
                assert groups.locator('h4').all_text_contents()==headings
                assert groups.evaluate_all('gs=>gs.every(g=>g.scrollWidth<=g.clientWidth+1)') , (w,lang)
                assert page.locator('#scene3d-cube').is_visible()
        page.locator('#scene3d-enable').uncheck()
        assert not page.locator('#settings-3d').is_visible()
        assert not errors,errors
        print('Round 825: settings grouping, bilingual headings and responsive containment verified')
    finally: browser.close()
