"""Spatial construction controls retain shared mobile touch sizes and alignment."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width':390,'height':844},has_touch=True,device_scale_factor=2)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#right-collapse').tap()
        page.locator('#scene3d-enable').check()
        page.locator('[data-spatial-tool=point]').click()
        for w,h in ((390,844),(320,640),(844,390)):
            page.set_viewport_size({'width':w,'height':h})
            for lang in ('en','zh'):
                page.locator('#ui-language').select_option(lang)
                fields=page.evaluate('''()=>['geometry3d-plane','geometry3d-offset'].map(id=>{const e=document.getElementById(id),r=e.getBoundingClientRect();return {width:r.width,height:r.height,top:r.top,font:parseFloat(getComputedStyle(e).fontSize)}})''')
                a,b=fields
                assert a['height']>=44 and b['height']>=44, (w,h,lang,fields)
                assert a['font']>=16 and b['font']>=16,(w,h,lang,fields)
                assert abs(a['width']-b['width'])<1 and abs(a['top']-b['top'])<1,(w,h,lang,fields)
        page.set_viewport_size({'width':390,'height':844})
        page.locator('#ui-language').select_option('en')
        page.locator('[data-spatial-tool=point]').click()
        offset=page.locator('#geometry3d-offset');offset.fill('2');offset.press('Tab')
        page.locator('#right-collapse').tap()
        canvas=page.locator('#drawing');box=canvas.bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
        def geometry():return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d'].get('geometry',[])
        def pointer(kind,dx=0):
            canvas.dispatch_event(kind,{'pointerId':97,'pointerType':'touch','isPrimary':True,'clientX':x+dx,'clientY':y,'button':0,'buttons':0 if kind in ('pointercancel','pointerup') else 1,'bubbles':True,'cancelable':True})
        # These are untrusted DOM events, not native touch gestures.
        pointer('pointerdown');assert not geometry()
        pointer('pointercancel');assert not geometry()
        pointer('pointerdown');pointer('pointermove',40);pointer('pointermove');pointer('pointerup');assert not geometry()
        page.touchscreen.tap(x,y)
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length===1")
        assert abs(geometry()[0]['xyz'][2]-2)<1e-8,geometry()
        assert not errors,errors
        print('PASS: portable mobile controls, synthetic cancellation and Playwright single tap')
    finally: browser.close()
