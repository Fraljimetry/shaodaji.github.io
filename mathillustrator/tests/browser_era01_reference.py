"""Reference remains in Properties and Help, not beside input fields."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    page = browser.new_page(viewport={'width':1440,'height':900})
    page.set_default_timeout(5000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(inline_html(legacy_search_expanded=False),wait_until='load')
    for spatial in (False,True):
        if spatial:
            page.set_viewport_size({'width':1440,'height':900})
            page.evaluate("document.body.classList.remove('mobile-left-open','mobile-right-open')")
            page.locator('#scene3d-enable').check()
        for lang in ('en','zh'):
            page.locator('#ui-language').select_option(lang)
            for width in (1440,768,390,320):
                page.set_viewport_size({'width':width,'height':900})
                page.evaluate('() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))')
                if width<=700 and not page.evaluate("document.body.classList.contains('mobile-left-open')"): page.locator('#left-collapse').click()
                assert page.locator('#algebra-reference,#plot-reference').count()==0
                for selector in ('#command','#unified-algebra-input'):
                    control=page.locator(selector)
                    assert control.is_visible(),(spatial,lang,width,selector)
                    r=control.bounding_box()
                    assert r['width']>0 and r['x']>=0 and r['x']+r['width']<=width+1,(width,selector,r)
                page.locator('#object-input-toggle').click()
                assert page.locator('#object-search').is_visible()
                page.locator('#object-input-toggle').click()
                assert page.locator('#unified-algebra-input').is_visible()
                assert page.locator('#help').is_visible()
                print('OK',spatial,lang,width,flush=True)
    assert not errors,errors
    browser.close()
