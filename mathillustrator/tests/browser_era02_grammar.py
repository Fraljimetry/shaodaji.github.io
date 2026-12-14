import re
from playwright.sync_api import sync_playwright
from browser_smoke import ROOT,inline_html,launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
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
            link=page.locator('.property-expression-reference');assert link.inner_text()==('参考' if lang=='zh' else 'Reference')
            assert link.get_attribute('href')=='geometry-reference.html?v='+re.search(r'app\.mjs\?cut=(round\d+)', (ROOT/'index.html').read_text(encoding='utf8')).group(1)+'#'+('spatial' if spatial else 'planar')+'-point-tool'
            for width in (1440,768,390,320):
                page.set_viewport_size({'width':width,'height':900})
                page.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")
                if width<=700 and not page.evaluate("document.body.classList.contains('mobile-left-open')"): page.locator('#left-collapse').click()
                link.scroll_into_view_if_needed()
                r=link.bounding_box(); caption=link.locator('xpath=../span').bounding_box(); assert abs((r['y']+r['height']/2)-(caption['y']+caption['height']/2))<2,(width,r,caption); assert r and r['x']>=0 and r['x']+r['width']<=width+1,(width,r)
            page.set_viewport_size({'width':1440,'height':900})
    browser.close()
    print('ERA02 PASS: 48 property viewport/language cases')
