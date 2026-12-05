"""Mobile drawers, object actions and simulated keyboard input."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in [(320,568),(390,844),(844,390),(820,1180)]:
        page=browser.new_page(viewport={'width':w,'height':h},has_touch=True,is_mobile=True)
        page.set_default_timeout(4000)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(),wait_until='load')
        page.locator('#left-collapse').tap()
        entry=page.locator('#unified-algebra-input')
        for s in ['A=(1,2)','B=(3,4)']:
            entry.tap();entry.fill(s);entry.press('Enter')
        assert page.locator('#objects .object').count()==2
        row=page.locator('#objects .object').first
        row.tap()
        toggle=row.locator('.object-menu-toggle');toggle.tap()
        menu=page.locator('#object-action-menu');box=menu.bounding_box()
        assert box and box['x']>=-1 and box['y']>=-1 and box['x']+box['width']<=w+1 and box['y']+box['height']<=h+1,(w,h,box)
        menu.locator('[data-action=visibility]').tap();assert menu.is_hidden()
        row.locator('.object-menu-toggle').tap();menu.locator('[data-action=visibility]').tap()
        page.locator('#object-input-toggle').tap();search=page.locator('#object-search');search.fill('nonexistent');assert page.locator('#objects .object').count()==0
        search.fill('');assert page.locator('#objects .object').count()==2
        page.locator('#object-input-toggle').tap()
        print('PASS 476',w,h,flush=True)
        entry.tap()
        vh=min(h-90,320)
        page.evaluate('v=>{Object.defineProperty(window.visualViewport,"height",{configurable:true,get:()=>v});window.visualViewport.dispatchEvent(new Event("resize"))}',vh)
        assert page.evaluate('document.documentElement.style.getPropertyValue("--mi-visible-height")')==f'{vh}px'
        entry.scroll_into_view_if_needed();b=entry.bounding_box();assert b['y']>=0 and b['y']+b['height']<=vh+1,(w,h,vh,b)
        entry.fill('C=(5,6)');entry.press('Enter');assert page.locator('#objects .object').count()==3
        assert not errors,errors
        print('PASS 477',w,h,flush=True)
        page.close()
    browser.close()
