"""Final slider release and planar touch history boundaries in a real browser."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.set_default_timeout(10000)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        source=inline_html(legacy_search_expanded=False, expose_state=True)
        source=source.replace('window.__round36Snapshot=()=>JSON.stringify(doc);', 'window.__round36Snapshot=()=>JSON.stringify(doc);window.__testView=()=>JSON.stringify(view);')
        page.set_content(source, wait_until='load')
        def view():
            return json.loads(page.evaluate('window.__testView()'))
        def state():
            return json.loads(page.evaluate('window.__round36Snapshot()'))
        def enter(source):
            field = page.locator('#unified-algebra-input')
            field.fill(source); field.press('Enter')
        def event(kind, x, y, pid=91, touch=False, primary=True, target='#drawing'):
            page.locator(target).evaluate('''(el,a)=>el.dispatchEvent(new PointerEvent(a.kind,{bubbles:true,pointerId:a.pid,pointerType:a.touch?'touch':'mouse',isPrimary:a.primary,button:0,buttons:a.kind==='pointerup'||a.kind==='pointercancel'?0:1,clientX:a.x,clientY:a.y}))''', dict(kind=kind,x=x,y=y,pid=pid,touch=touch,primary=primary))
        enter('a = Slider(1, 6, 0.5, 2)'); enter('A=(a,a)')
        handle = page.locator('[data-slider-handle="a"]'); handle.wait_for(state='attached')
        box = handle.bounding_box(); x=box['x']+box['width']/2; y=box['y']+box['height']/2
        initial=state()
        event('pointerdown',x,y,target='[data-slider-handle="a"]');event('pointerup',x+74,y)
        moved=state(); assert moved['algebra']['sliders'][0]['value']==4.5,moved['algebra']
        assert moved['objects'][0]['xy']==[4.5,4.5]
        page.locator('#undo').click(); assert state()==initial
        page.locator('#redo').click(); assert state()==moved
        page.locator('#undo').click(); assert state()==initial
        page.wait_for_function("document.querySelector('[data-slider-handle=\"a\"]') !== null")
        box=handle.bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
        event('pointerdown',x+3,y,target='[data-slider-handle="a"]');event('pointermove',x+40,y);event('pointermove',x+3,y);event('pointerup',x+3,y)
        assert state()==initial,'return to start must not quantize or create history'
        assert page.locator('#redo').is_enabled(),'no-op gesture discarded redo'
        # Pending planar touch must consume the first undo as cancellation,
        # not navigate history. Subsequent valid tap must still work.
        page.locator('[data-tool-choice="point"]').click()
        box=page.locator('#drawing').bounding_box();x=box['x']+box['width']*.72;y=box['y']+box['height']*.73
        event('pointerdown',x,y,101,True);page.locator('#undo').evaluate('e=>e.click()');event('pointerup',x,y,101,True)
        assert state()==initial,'pending planar tap consumed history or created geometry'
        # Planar two-contact preview cancellation must also leave history intact.
        before_view=view()
        event('pointerdown',x-40,y,101,True);event('pointerdown',x+40,y,102,True,False)
        event('pointermove',x-80,y,101,True);event('pointermove',x+80,y,102,True,False)
        assert view()['scale']!=before_view['scale'],'pinch did not zoom'
        page.locator('#undo').evaluate('e=>e.click()')
        assert view()==before_view,'undo did not restore planar viewport'
        event('pointermove',x-100,y,101,True);event('pointermove',x+100,y,102,True,False)
        assert view()==before_view,'cancelled touch contacts restarted pinch'
        event('pointerup',x-100,y,101,True);event('pointerup',x+100,y,102,True,False)
        assert state()==initial,'planar pinch consumed history'
        event('pointerdown',x,y,103,True);event('pointerup',x,y,103,True)
        assert len(state()['objects'])==2,state()['objects']
        page.locator('#undo').click(); assert state()==initial
        # Cancellation of one of three contacts must not re-arm the surviving pair.
        before_view=view()
        event('pointerdown',x-40,y,111,True);event('pointerdown',x+40,y,112,True,False)
        event('pointerdown',x,y+40,113,True,False)
        event('pointercancel',x,y+40,113,True,False)
        event('pointermove',x-100,y,111,True);event('pointermove',x+100,y,112,True,False)
        assert view()==before_view,'cancelled third contact rearmed pinch'
        event('pointerup',x-100,y,111,True);event('pointerup',x+100,y,112,True,False)
        # A panel contact interrupts the current canvas pair until lift.
        event('pointerdown',x-40,y,114,True);event('pointerdown',x+40,y,115,True,False)
        event('pointerdown',10,10,116,True,False,target='#undo')
        event('pointermove',x-100,y,114,True);event('pointermove',x+100,y,115,True,False)
        assert view()==before_view,'panel interruption rearmed pinch'
        event('pointerup',x-100,y,114,True);event('pointerup',x+100,y,115,True,False)
        # Spatial pinch must obey the same suppression after undo.
        page.locator('#scene3d-enable').check()
        spatial=state(); assert spatial['scene3d']['options']['zoom']>0
        box=page.locator('#drawing').bounding_box();x=box['x']+box['width']*.55;y=box['y']+box['height']*.65
        event('pointerdown',x-40,y,104,True);event('pointerdown',x+40,y,105,True,False)
        event('pointermove',x-80,y,104,True);event('pointermove',x+80,y,105,True,False)
        assert state()['scene3d']['options']['zoom']!=spatial['scene3d']['options']['zoom']
        page.locator('#undo').evaluate('e=>e.click()')
        assert state()==spatial
        event('pointermove',x-100,y,104,True);event('pointermove',x+100,y,105,True,False)
        event('pointerup',x-100,y,104,True);event('pointerup',x+100,y,105,True,False)
        assert state()==spatial,'cancelled spatial pinch restarted'
        assert not errors,errors
        print('PASS planar slider release, no-op redo preservation, pending touch and pinch undo cancellation, recovery (synthetic pointer events)',flush=True)
    finally:
        browser.close()
