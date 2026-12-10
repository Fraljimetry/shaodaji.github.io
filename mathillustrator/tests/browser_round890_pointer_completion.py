"""Spatial pointer completion uses release coordinates and respects open overlays."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import launch_portable_browser
from browser_round45_3d_trash_storage import html
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(html({}),wait_until='load')
        page.locator('#scene3d-enable').check()
        page.locator('#geometry3d-tool').evaluate("e=>{e.value='camera';e.dispatchEvent(new Event('change'))}")
        canvas=page.locator('#drawing')
        b=canvas.bounding_box(); x=b['x']+b['width']/2;y=b['y']+b['height']/2
        def options(): return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['options']
        def event(kind,dx=0,dy=0):
            canvas.evaluate('''(el,a)=>el.dispatchEvent(new PointerEvent(a.kind,{bubbles:true,pointerId:91,pointerType:'mouse',isPrimary:true,button:0,buttons:a.kind==='pointerup'?0:1,clientX:a.x,clientY:a.y}))''',dict(kind=kind,x=x+dx,y=y+dy))
        before=options();event('pointerdown');event('pointerup',30,20)
        after=options();assert abs(after['yaw']-max(-180,min(180,before['yaw']-9.6)))<1e-6,(before,after)
        assert abs(after['pitch']-max(-89,min(89,before['pitch']+5.6)))<1e-6
        event('pointerdown');event('pointermove',40,20);event('pointercancel',40,20)
        assert options()==after
        page.locator('#export-menu').evaluate('e=>e.hidden=false')
        event('pointerdown');event('pointerup',30,20)
        assert options()==after
        assert not errors,errors
        print('Spatial release coordinates, cancelled camera rollback and overlay guard verified (synthetic pointer events)')
        print('PASS', flush=True)
    finally: browser.close()
