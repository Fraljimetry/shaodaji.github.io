"""Shared fill controls, independent colors, legacy disks and actual SVG output."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
        page.locator('#scene3d-enable').check()
        fixture=Path(__file__).parent/'fixtures'/'spatial_properties_audit.json'
        data=json.loads(fixture.read_text())
        for o in data['scene3d']['geometry']:o['hidden']=False
        page.locator('#open-file').set_input_files({'name':'fill.json','mimeType':'application/json','buffer':json.dumps(data).encode()})
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry.length===72")
        page.locator('#show-hidden').check()
        def state():return json.loads(page.evaluate('window.__round36Snapshot()'))
        def obj(id):return next(o for o in state()['scene3d']['geometry'] if o['id']==id)
        def select(kind):
            o=next(o for o in state()['scene3d']['geometry'] if o['type']==kind and not o.get('hidden'))
            page.locator(f'[data-spatial-id="{o["id"]}"] .object-label').evaluate('e=>e.click()');return o['id']
        def fill(id):return page.locator(f'[data-geometry3d-fill="{id}"]')
        toggle=page.locator('#new-fill-enabled');props=page.locator('#properties')
        assert page.locator('#default-fill').is_visible()
        for kind in ['triangle','circle','plane','tetrahedron','cylinder','cone','sphere','circumsphere']:
            id=select(kind);assert toggle.is_enabled(),kind
            stroke=obj(id).get('color');picker=props.locator('.style-fill input[type=color]')
            assert picker.is_visible(),kind
            picker.evaluate("e=>{e.value='#ef4444';e.dispatchEvent(new Event('change',{bubbles:true}))}")
            page.wait_for_function('(id)=>JSON.parse(window.__round36Snapshot()).scene3d.geometry.find(o=>o.id===id).fillColor==="#ef4444"',arg=id)
            assert obj(id).get('color')==stroke and obj(id)['fillEnabled'] is True
            fill(id).first.wait_for(state='attached');assert fill(id).first.get_attribute('fill')=='#ef4444'
            toggle.uncheck();fill(id).first.wait_for(state='detached');assert obj(id)['fillEnabled'] is False
            toggle.check();fill(id).first.wait_for(state='attached');assert obj(id)['fillEnabled'] is True
        select('point');assert toggle.is_disabled();assert props.locator('.style-fill').count()==0
        assert not errors,errors
        print('Eight spatial families: independent fill colors, toggle, shared defaults and unsupported point controls verified')
    finally:browser.close()
