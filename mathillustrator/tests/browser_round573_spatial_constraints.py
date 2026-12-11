"""Portable browser: point-on-segment, constrained drag, parameter editing, persistence."""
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
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        def state(): return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']
        def objects(): return state().get('geometry',[])
        def tool(name): page.locator('#geometry3d-tool').select_option(name, force=True)
        def row(id): return page.locator(f'[data-spatial-id="{id}"]')
        def point(id):
            b=page.locator(f'[data-geometry3d-point="{id}"]').bounding_box();return b['x']+b['width']/2,b['y']+b['height']/2
        b=page.locator('#drawing').bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
        tool('segment');page.mouse.click(x-70,y);page.mouse.click(x+70,y)
        row('g3').wait_for();page.locator('[data-geometry3d-linear="g3"]').wait_for(state='attached')
        a,b=point('g1'),point('g2')
        def at(t): return tuple(u+(v-u)*t for u,v in zip(a,b))
        tool('pointOnObject');page.mouse.click(*at(.5));row('g4').wait_for()
        assert objects()[-1]['refs']==['g3'],objects()
        assert abs(objects()[-1]['parameters'][0]-.5)<.2,objects()
        page.locator('[data-geometry3d-point="g4"]').wait_for(state='attached')
        tool('select');page.locator('[data-geometry3d-point="g4"]').wait_for(state='visible');page.mouse.move(*point('g4'));page.mouse.down();page.mouse.move(*at(.8),steps=8);page.mouse.up()
        assert objects()[-1]['parameters'][0]>.6,objects()
        row('g4').click();field=page.locator('#properties [data-property-label="Parameter"] input')
        # Precision fields expand on focus. Focus before selecting/replacing
        # the displayed compact number, just as a keyboard user would.
        field.focus();assert float(field.input_value())==objects()[-1]['parameters'][0]
        field.press('ControlOrMeta+a');field.press_sequentially('1/4');field.press('Tab')
        assert objects()[-1]['parameters']==[.25],objects()
        before=state();page.locator('#undo').click();assert objects()[-1]['parameters'][0]>.6
        page.locator('#redo').click();assert state()==before
        with page.expect_download() as pending: page.locator('#save').click()
        saved=json.loads(pending.value.path().read_bytes());assert saved['scene3d']==before
        page.locator('#new').click();page.locator('#open-file').set_input_files({'name':'constraints.json','mimeType':'application/json','buffer':json.dumps(saved).encode()})
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length===4")
        assert state()==before
        assert not errors,errors
        print('PASS: Round573 Chromium: constraint construction, drag, parameter edit, undo/redo and reopen verified')
    finally: browser.close()
