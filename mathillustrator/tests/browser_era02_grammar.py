from playwright.sync_api import sync_playwright
from browser_smoke import ROOT,inline_html,launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    page=browser.new_page(viewport={'width':1440,'height':900})
    page.set_content((ROOT/'tutorial.html').read_text())
    for theme,lang in ((t,l) for t in ('light','dark') for l in ('en','zh')):
        if page.locator('html').get_attribute('data-theme')!=theme: page.locator('#theme-switch').click()
        if page.locator('html').get_attribute('data-lang')!=lang: page.locator('#lang-switch').click()
        for width in (320,390,768,1440):
            page.set_viewport_size({'width':width,'height':900})
            assert page.evaluate('''()=>[...document.querySelectorAll('.grammar-links a')].every(a=>document.querySelector(a.hash)&&a.getBoundingClientRect().right<=innerWidth+1&&a.innerText.trim())''')
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    page.close()
    page=browser.new_page(viewport={'width':1440,'height':900})
    page.set_default_timeout(5000)
    page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
    for spatial in (False,True):
        if spatial: page.evaluate("document.body.classList.remove('mobile-left-open','mobile-right-open')"); page.locator('#scene3d-enable').check()
        entry=page.locator('#unified-algebra-input');entry.fill('B=(1,2,3)' if spatial else 'A=(1,2)');entry.press('Enter')
        import json
        snapshot=json.loads(page.evaluate('window.__round36Snapshot()'))
        obj=next(o for o in (snapshot['scene3d']['geometry'] if spatial else snapshot['objects']) if o['name']==('B' if spatial else 'A'))
        page.locator(f'{"#objects-3d" if spatial else "#objects"} [data-{ "spatial-id" if spatial else "id" }="{obj["id"]}"]').click()
        for theme,lang in ((t,l) for t in ('light','dark') for l in ('en','zh','en')):
            if page.locator('html').get_attribute('data-theme')!=theme: page.locator('#header-theme').click()
            page.locator('#ui-language').select_option(lang)
            link=page.locator('.property-expression-reference');assert link.inner_text()==('表达式参考' if lang=='zh' else 'Expression reference')
            assert link.get_attribute('href')=='expression-reference.html?v=dr07#construction-expressions'
            for width in (1440,768,390,320):
                page.set_viewport_size({'width':width,'height':900})
                page.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")
                if width<=700 and not page.evaluate("document.body.classList.contains('mobile-left-open')"): page.locator('#left-collapse').click()
                link.scroll_into_view_if_needed()
                r=link.bounding_box(); caption=link.locator('xpath=../span').bounding_box(); assert abs((r['y']+r['height']/2)-(caption['y']+caption['height']/2))<2,(width,r,caption); assert r and r['x']>=0 and r['x']+r['width']<=width+1,(width,r)
            page.set_viewport_size({'width':1440,'height':900})
    browser.close()
    print('ERA02 PASS: 16 guide and 48 property viewport/language cases')
