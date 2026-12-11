"""Chromium: whole-object transformation, parameter editing, selection and export."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        page.set_default_timeout(7000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        def state(): return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']
        def objects(): return state().get('geometry',[])
        def tool(name): page.locator('#geometry3d-tool').select_option(name, force=True)
        def point(id):
            loc=page.locator(f'[data-geometry3d-point="{id}"]');loc.wait_for(state='attached')
            b=loc.bounding_box();return b['x']+b['width']/2,b['y']+b['height']/2
        box=page.locator('#drawing').bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
        tool('segment');page.mouse.click(x-80,y);page.mouse.click(x+80,y)
        tool('point');page.mouse.click(x,y-90)
        a,b,c=point('g1'),point('g2'),point('g4');mid=tuple((u+v)/2 for u,v in zip(a,b))
        tool('dilatedPoint');page.locator('#geometry3d-parameter').fill('2')
        before=objects();page.mouse.click(*mid);page.mouse.move(*c)
        page.locator('[data-geometry3d-relation-preview]').first.wait_for(state='attached');assert objects()==before
        page.mouse.click(*c);t=objects()[-1];assert len(objects())==len(before)+1 and t['type']=='segment' and t['transform']=='dilatedPoint' and t['transformParameter']==2,objects()
        page.locator(f'[data-geometry3d-linear="{t["id"]}"]').first.wait_for(state='attached')
        field=page.locator('#properties [data-property-label="Scale factor"] input');field.fill('1/2');field.press('Enter');assert objects()[-1]['transformParameter']==.5
        page.locator('#undo').click();assert objects()[-1]['transformParameter']==2
        page.locator('#redo').click();assert objects()[-1]['transformParameter']==.5
        tool('distanceMeasurement');page.mouse.click(*a);page.mouse.click(*c);m=objects()[-1];assert m['type']=='distanceMeasurement'
        # Click a visible measurement stroke away from the original segment and points.
        tool('select')
        stroke=page.locator(f'line[data-geometry3d-measurement="{m["id"]}"]')
        xy=stroke.evaluate("""e=>{const p=new DOMPoint(.7*e.x1.baseVal.value+.3*e.x2.baseVal.value,.7*e.y1.baseVal.value+.3*e.y2.baseVal.value).matrixTransform(e.getScreenCTM());return [p.x,p.y];}""")
        page.mouse.click(*xy)
        page.locator('#properties [data-property-label="Distance (units)"]').wait_for(state='attached')
        # Clear selection, then click the rendered measurement label itself.
        tool('select');page.mouse.click(x+150,y+100)
        label=page.locator(f'text[data-geometry3d-measurement="{m["id"]}"]');label.wait_for(state='attached')
        lb=label.bounding_box();page.mouse.click(lb['x']+lb['width']/2,lb['y']+lb['height']/2)
        page.locator('#properties [data-property-label="Distance (units)"]').wait_for(state='attached')
        before=state()
        with page.expect_download() as pending: page.locator('#save').click()
        saved=json.loads(pending.value.path().read_bytes());assert saved['scene3d']==before
        page.locator('#export-open').click()
        with page.expect_download() as pending: page.locator('#export-options button',has_text='SVG').click()
        svg=pending.value.path().read_text();assert f'data-geometry3d-linear="{t["id"]}"' in svg and f'data-geometry3d-measurement="{m["id"]}"' in svg
        assert state()==before
        page.locator('#open-file').set_input_files({'name':'transforms.json','mimeType':'application/json','buffer':json.dumps(saved).encode()})
        assert state()==before
        assert not errors,errors
        print('PASS: Round630: whole segment dilation, preview, parameter editing, measurement picking, undo/redo, save/reopen and SVG verified')
    finally: browser.close()
