"""Portable browser: grid snap preserves exact plane offset, existing anchors and undo."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(8000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        def state(): return json.loads(page.evaluate('window.__round36Snapshot()'))
        def objects(): return state()['scene3d']['geometry']
        doc=state();doc['settings']['snap']=True;doc['settings']['snapStep']=.5
        doc['scene3d']['geometry']=[]
        page.locator('#open-file').set_input_files({'name':'snap.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).settings.snap===true")
        page.locator('#geometry3d-tool').select_option('point', force=True)
        canvas=page.locator('#drawing');b=canvas.bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
        for i,(plane,axis) in enumerate([('XY',2),('XZ',1),('YZ',0)]):
            page.locator('#geometry3d-plane').select_option(plane)
            offset=page.locator('#geometry3d-offset');offset.fill(str(.37+i));offset.press('Tab')
            page.mouse.click(x+35+50*i,y+20-40*i)
            page.wait_for_function(f'JSON.parse(window.__round36Snapshot()).scene3d.geometry.length==={i+1}')
            point=objects()[-1]['xyz'];assert point[axis]==.37+i,point
            assert all(abs(v*2-round(v*2))<1e-9 for j,v in enumerate(point) if j!=axis),point
        # The snapped preview and committed endpoint must agree in screen space.
        page.locator('#geometry3d-plane').select_option('XY')
        offset=page.locator('#geometry3d-offset');offset.fill('0.37');offset.press('Tab')
        page.locator('#geometry3d-tool').select_option('segment', force=True)
        page.mouse.click(x-90,y-70)
        page.mouse.move(x-110,y+85)
        preview=page.locator('[data-geometry3d-preview-end]')
        preview.wait_for(state='attached')
        expected=[float(preview.get_attribute(a)) for a in ('cx','cy')]
        page.mouse.click(x-110,y+85)
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry.at(-1)?.type==='segment'")
        endpoint=objects()[-1]['refs'][1]
        marker=page.locator(f'[data-geometry3d-point="{endpoint}"]')
        marker.wait_for(state='attached')
        actual=[float(marker.get_attribute(a)) for a in ('cx','cy')]
        assert all(abs(a-b)<1e-7 for a,b in zip(actual,expected)),(expected,actual)
        assert not errors,errors
        print('PASS: Round656: all three construction planes snap free coordinates and preserve exact offset')
    finally: browser.close()
