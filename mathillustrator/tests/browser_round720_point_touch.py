"""Touch cancellation and construction-plane changes must not commit geometry."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium
with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},has_touch=True)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.set_default_timeout(8000)
        def controls(action):
            page.locator('#right-collapse').tap()
            action()
            page.locator('#right-collapse').tap()
        controls(lambda: page.locator('#scene3d-enable').check())
        canvas=page.locator('#drawing');b=canvas.bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
        def geometry(): return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d'].get('geometry',[])
        def touch(kind,points):
            cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[{'x':a,'y':b,'id':i} for i,a,b in points]})
        cdp=page.context.new_cdp_session(page)
        controls(lambda: page.locator('#geometry3d-tool').select_option('segment', force=True))
        page.touchscreen.tap(x,y)
        page.locator('[data-geometry3d-draft]').wait_for(state='attached')
        touch('touchStart',[(1,x+60,y),(2,x-60,y)])
        touch('touchMove',[(1,x+90,y),(2,x-90,y)])
        touch('touchEnd',[])
        page.locator('[data-geometry3d-draft]').wait_for(state='detached')
        assert not geometry(),geometry()
        page.touchscreen.tap(x,y)
        page.locator('[data-geometry3d-draft]').wait_for(state='attached')
        controls(lambda: page.locator('#geometry3d-plane').select_option('XZ'))
        page.locator('[data-geometry3d-draft]').wait_for(state='detached')
        assert not geometry(),geometry()
        controls(lambda: page.locator('#geometry3d-plane').select_option('XY'))
        controls(lambda: page.locator('#geometry3d-tool').select_option('point', force=True))
        offset=page.locator('#geometry3d-offset')
        def set_offset(value):
            offset.fill(value);offset.press('Tab')
        controls(lambda: set_offset(''))
        page.touchscreen.tap(x,y);assert not geometry(),geometry()
        controls(lambda: set_offset('2'))
        # A cancelled single-finger point gesture never creates an object.
        touch('touchStart',[(1,x,y)])
        touch('touchCancel',[])
        assert not geometry(),geometry()
        # Release just outside the drawing (less than the movement threshold).
        # Use the bottom edge away from the floating controls.
        b=canvas.bounding_box();edge=b['y']+b['height']
        touch('touchStart',[(1,x,edge-2)])
        touch('touchMove',[(1,x,edge+3)])
        touch('touchEnd',[])
        assert not geometry(),geometry()
        # A gesture that travels beyond the tap threshold and returns is not a tap.
        touch('touchStart',[(1,x,y)])
        touch('touchMove',[(1,x+40,y)])
        touch('touchMove',[(1,x,y)])
        touch('touchEnd',[])
        assert not geometry(),geometry()
        page.touchscreen.tap(x,y)
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length===1")
        assert abs(geometry()[0]['xyz'][2]-2)<1e-8,geometry()
        assert not errors,errors
        print('PASS: Round720 Chromium: out-and-back cancellation, pinch cancellation, plane change, invalid and valid offsets verified')
    finally: browser.close()
