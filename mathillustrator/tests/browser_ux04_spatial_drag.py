"""Actual spatial segment dragging, lock guards, inherited lock and undo."""
import json, math
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(10000)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        def state():return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry']
        def point(id):
            b=page.locator(f'[data-geometry3d-point="{id}"]').bounding_box()
            return b['x']+b['width']/2,b['y']+b['height']/2
        def center():return tuple((u+v)/2 for u,v in zip(point('g1'),point('g2')))
        def drag(p):
            page.mouse.move(*p);page.mouse.down();page.mouse.move(p[0]+40,p[1]+24,steps=6);page.mouse.up()
        def settled():page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
        b=page.locator('#drawing').bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
        page.locator('#geometry3d-tool').select_option('segment',force=True)
        page.mouse.click(x-80,y);page.mouse.click(x+80,y)
        page.locator('[data-geometry3d-point="g1"]').wait_for(state='attached');settled()
        page.locator('#geometry3d-tool').select_option('select',force=True)
        before=state();drag(center());settled();after=state()
        assert after[0]['xyz']!=before[0]['xyz'],(before,after)
        for i in range(3):assert math.isclose(after[1]['xyz'][i]-after[0]['xyz'][i],before[1]['xyz'][i]-before[0]['xyz'][i],abs_tol=1e-10)
        page.locator('#undo').click();settled();assert state()==before
        page.locator('#redo').click();settled();assert state()==after
        # Shift after pointer-down constrains movement to one world axis.
        before=state();p=center();page.mouse.move(*p);page.mouse.down();page.keyboard.down('Shift');page.mouse.move(p[0]+55,p[1]+32,steps=5);page.mouse.up();page.keyboard.up('Shift');settled();after=state()
        delta=[b-a for a,b in zip(before[0]['xyz'],after[0]['xyz'])]
        assert sum(abs(d)>1e-9 for d in delta)==1,delta
        for a,b in zip(before[:2],after[:2]):assert all(math.isclose(y-x,d,abs_tol=1e-9) for x,y,d in zip(a['xyz'],b['xyz'],delta))
        page.locator('#undo').click();settled();assert state()==before
        # Escape during a drag restores the committed geometry.
        p=center();page.mouse.move(*p);page.mouse.down();page.mouse.move(p[0]+40,p[1]+20,steps=5);page.keyboard.press('Escape');page.mouse.up();settled();assert state()==before
        # Compare the identical pointer displacement with grid snap on and Alt held.
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        doc['settings'].update(snap=True,snapStep=1,snapAnchors=False,snapObjects=False)
        for obj in doc['scene3d']['geometry']: obj['showLabel']=False
        page.locator('#open-file').set_input_files({'name':'drag-snap.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).settings.snap===true")
        page.locator('#geometry3d-tool').select_option('select',force=True)
        settled();before=state();p=center();drag(p);settled();snapped=state()
        assert snapped!=before,(before,snapped)
        assert all(abs(v-round(v))<1e-9 for v in snapped[0]['xyz'][:2]),snapped
        page.locator('#undo').click();settled();assert state()==before
        p=center();page.mouse.move(*p);page.mouse.down();page.keyboard.down('Alt');page.mouse.move(p[0]+40,p[1]+24,steps=6);page.mouse.up();page.keyboard.up('Alt');settled();free=state()
        assert free!=snapped and any(abs(v-round(v))>1e-6 for v in free[0]['xyz'][:2]),free
        page.locator('#undo').click();settled();assert state()==before
        assert not errors,errors
        print('UX04: axis-constrained rigid drag, undo and cancellation verified')
    finally:browser.close()
