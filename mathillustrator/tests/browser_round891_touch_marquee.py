"""Spatial touch hold marquee, quick orbit and cancellation."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import launch_portable_browser
from browser_round45_3d_trash_storage import html
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},has_touch=True)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(html({}),wait_until='load')
        page.locator('#scene3d-enable').evaluate("e=>{e.checked=true;e.dispatchEvent(new Event('change'))}")
        b=page.locator('#drawing').bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
        page.locator('#geometry3d-tool').evaluate("e=>{e.value='segment';e.dispatchEvent(new Event('change'))}")
        page.mouse.click(x-80,y);page.mouse.click(x+80,y)
        page.locator('[data-geometry3d-point="g1"]').wait_for(state='attached')
        page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
        page.locator('#geometry3d-tool').evaluate("e=>{e.value='select';e.dispatchEvent(new Event('change'))}")
        page.locator('[data-geometry3d-point="g1"]').wait_for(state='visible')
        page.locator('[data-geometry3d-point="g2"]').wait_for(state='visible')
        a=page.locator('[data-geometry3d-point="g1"]').bounding_box();b=page.locator('[data-geometry3d-point="g2"]').bounding_box()
        left=min(a['x'],b['x'])-25;right=max(a['x']+a['width'],b['x']+b['width'])+25;top=min(a['y'],b['y'])-25;bottom=max(a['y']+a['height'],b['y']+b['height'])+25
        before=json.loads(page.evaluate('window.__round36Snapshot()'))
        canvas=page.locator('#drawing')
        def touch(kind,x,y,pid=91,primary=True):
            canvas.evaluate("""(el,a)=>el.dispatchEvent(new PointerEvent(a.kind,{bubbles:true,pointerId:a.pid,pointerType:'touch',isPrimary:a.primary,button:0,buttons:a.kind==='pointerup'?0:1,clientX:a.x,clientY:a.y}))""",dict(kind=kind,x=x,y=y,pid=pid,primary=primary))
        touch('pointerdown',left,top);page.wait_for_timeout(600);touch('pointermove',right,bottom)
        assert page.locator('[data-spatial-marquee]').count()==1
        touch('pointerup',right,bottom)
        assert page.locator('#objects-3d .selected').count()==3
        assert page.locator('[data-spatial-marquee]').count()==0
        assert json.loads(page.evaluate('window.__round36Snapshot()'))==before
        page.wait_for_timeout(200)
        touch('pointerdown',left,top);page.wait_for_timeout(600);touch('pointermove',right,bottom);touch('pointercancel',right,bottom)
        assert page.locator('[data-spatial-marquee]').count()==0
        assert page.locator('#objects-3d .selected').count()==3
        assert json.loads(page.evaluate('window.__round36Snapshot()'))==before
        touch('pointerdown',left,top);touch('pointermove',left+20,top+10);touch('pointerup',left+20,top+10)
        assert page.locator('[data-spatial-marquee]').count()==0
        assert json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['options']['yaw']!=before['scene3d']['options']['yaw']
        assert not errors,errors
        print('Spatial touch hold marquee, cancellation, selection retention and quick orbit verified')
        print('PASS', flush=True)
    finally:browser.close()
