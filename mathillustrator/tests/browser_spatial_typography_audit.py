"""Spatial text editing, label whitespace and responsive typography."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on("dialog",lambda d:d.accept())
        page.set_default_timeout(8000)
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        doc['scene3d']['geometry']=[{'id':'a','type':'point','xyz':[0,0,0],'name':'α  A'},{'id':'b','type':'point','xyz':[1,0,0],'name':'B'},{'id':'m','type':'distanceMeasurement','refs':['a','b'],'name':'距离  d'}]
        page.locator('#open-file').set_input_files({'name':'text.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.locator('[data-geometry3d-label="a"]').wait_for(state='attached')
        page.locator('[data-spatial-id="a"]').click()
        for width in (1440,1024,768):
            page.set_viewport_size({'width':width,'height':900})
            for lang in ('en','zh'):
                page.locator('#ui-language').select_option(lang)
                assert page.evaluate('''()=>{const r=document.querySelector('#properties [data-property-label="Name"]'),i=r.querySelector('input');return i.getBoundingClientRect().width>=r.getBoundingClientRect().width-2}'''),(width,lang,'Name editor not full width')
                assert page.evaluate('''()=>{const fields=[...document.querySelectorAll("#properties .spatial-coordinate-grid input")].map(e=>e.getBoundingClientRect());return fields.length===3&&fields.every(r=>Math.abs(r.width-fields[0].width)<1&&Math.abs(r.top-fields[0].top)<1)&&fields.every((r,i)=>!i||r.left>=fields[i-1].right)}'''),(width,lang,'coordinate alignment')
        m=page.locator('text[data-geometry3d-measurement="m"]')
        assert m.get_attribute('xml:space')=='preserve','measurement label loses authored spaces'
        assert m.text_content()=='距离  d: 1'
        assert not errors,errors
        print('Spatial typography: full-width names, aligned numeric fields, bilingual desktop/tablet, measurement whitespace verified')
    finally: browser.close()
