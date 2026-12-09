"""Camera angle edits retain live object controls and commit normal history."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium
with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(8000)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        def state():return json.loads(page.evaluate('window.__round36Snapshot()'))
        def settled():page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
        doc=state();doc['scene3d']['geometry']=[{'id':'a','type':'point','xyz':[0,0,0],'name':'A'},{'id':'b','type':'point','xyz':[1,0,0],'name':'B'},{'id':'m','type':'midpoint','refs':['a','b'],'name':'M'}]
        page.locator('#open-file').set_input_files({'name':'camera.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.locator('[data-geometry3d-point="a"]').wait_for(state='attached')
        page.locator('[data-spatial-id="a"]').click();settled()
        before=state()
        page.evaluate('''()=>{window.__auditRow=document.querySelector('[data-spatial-id="a"]');window.__auditField=document.querySelector('#properties [data-property-label="X"] input');}''')
        for key,value in [('yaw','32'),('pitch','45')]:
            field=page.locator('#scene3d-'+key);field.fill(value);field.dispatch_event('change');settled()
            assert page.evaluate('''()=>window.__auditRow===document.querySelector('[data-spatial-id="a"]')&&window.__auditRow.classList.contains('selected')&&window.__auditField===document.querySelector('#properties [data-property-label="X"] input')''')
        after=state();assert before['scene3d']['geometry']==after['scene3d']['geometry'];assert after['scene3d']['options']['yaw']==32 and after['scene3d']['options']['pitch']==45
        page.locator('#undo').click();settled();assert state()['scene3d']['options']['pitch']==before['scene3d']['options']['pitch']
        page.locator('#redo').click();settled();assert state()==after
        page.locator('[data-spatial-id="a"] button[aria-label="Hide"]').click();settled();assert next(o for o in state()['scene3d']['geometry'] if o['id']=='a')['hidden'] is True
        assert page.locator('[data-geometry3d-point="a"]').count()==0
        assert not errors,errors
        print('Camera controls: yaw/pitch preserve selection and controls; history and object visibility verified')
    finally:browser.close()
