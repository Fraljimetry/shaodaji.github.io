"""Undo cancels pending touch construction and spatial pinch without history changes."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium
with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},has_touch=True)
        page.set_default_timeout(10000)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        def controls(action):
            page.locator('#right-collapse').tap();action();page.locator('#right-collapse').tap()
        controls(lambda:page.locator('#scene3d-enable').check())
        controls(lambda:page.locator('#auto-pan').uncheck())
        controls(lambda:page.locator('#geometry3d-tool').select_option('point', force=True))
        b=page.locator('#drawing').bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
        def state():return json.loads(page.evaluate('window.__round36Snapshot()'))
        cdp=page.context.new_cdp_session(page)
        def touch(kind,points):cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[{'x':a,'y':b,'id':i} for i,a,b in points]})
        def undo():page.locator('#undo').evaluate('(el)=>el.click()')
        page.touchscreen.tap(x,y);page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length===1")
        original=state()
        touch('touchStart',[(1,x+40,y+20)]);undo();touch('touchEnd',[])
        assert state()==original,'Pending touch consumed history or created a point'
        touch('touchStart',[(1,x-60,y),(2,x+60,y)])
        touch('touchMove',[(1,x-100,y),(2,x+100,y)])
        assert state()['scene3d']['options']['zoom']!=original['scene3d']['options']['zoom']
        undo();touch('touchEnd',[])
        assert state()==original,'Canceled pinch altered document or history'
        # Browser-protocol cancellation must roll back a live pinch, not commit zoom.
        touch('touchStart',[(1,x-60,y),(2,x+60,y)])
        touch('touchMove',[(1,x-100,y),(2,x+100,y)])
        assert state()['scene3d']['options']['zoom']!=original['scene3d']['options']['zoom']
        touch('touchCancel',[])
        assert state()==original,'Native touch cancellation committed zoom'
        page.touchscreen.tap(x+50,y+30)
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length===2")
        undo();assert state()==original
        assert not errors,errors
        print('PASS: Spatial touch history: pending tap, pinch cancellation and recovery verified')
    finally:browser.close()
