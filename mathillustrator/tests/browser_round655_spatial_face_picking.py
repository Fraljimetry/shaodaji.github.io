"""Select solid interiors and create a volume measurement without edge clicks."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium
with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(8000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        def state(): return json.loads(page.evaluate('window.__round36Snapshot()'))
        doc=state()
        doc['scene3d']['geometry']=[{'id':i,'type':'point','xyz':p,'hidden':True} for i,p in zip('abcd',[[0,0,0],[2,0,0],[0,2,0],[0,0,2]])]+[{'id':'solid','type':'tetrahedron','refs':list('abcd')}]
        page.locator('#open-file').set_input_files({'name':'solid.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        face=page.locator('[data-geometry3d-fill="solid"]').first
        face.wait_for(state='attached')
        pos=page.locator('[data-geometry3d-fill="solid"]').evaluate_all('''faces=>{const f=faces.sort((a,b)=>{const area=f=>{const p=Array.from(f.points);return Math.abs(p.reduce((s,v,i)=>{const q=p[(i+1)%p.length];return s+v.x*q.y-v.y*q.x},0))};return area(b)-area(a)})[0];const p=Array.from(f.points);const q=new DOMPoint(p.reduce((s,v)=>s+v.x,0)/p.length,p.reduce((s,v)=>s+v.y,0)/p.length).matrixTransform(f.getScreenCTM());return [q.x,q.y]}''')
        page.locator('#geometry3d-tool').select_option('select', force=True)
        page.mouse.click(*pos)
        assert page.locator('[data-spatial-id="solid"]').evaluate("n=>n.classList.contains('selected')")
        page.locator('#geometry3d-tool').select_option('volumeMeasurement', force=True)
        page.mouse.click(*pos)
        assert state()['scene3d']['geometry'][-1]['type']=='volumeMeasurement',state()['scene3d']['geometry']
        assert state()['scene3d']['geometry'][-1]['refs']==['solid']
        assert not errors,errors
        print('Round655 Chromium: solid-face selection and volume reference verified')
    finally: browser.close()
