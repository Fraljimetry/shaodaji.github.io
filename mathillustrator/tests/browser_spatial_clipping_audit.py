"""Spatial triangle and solid fill/pick agree at the perspective near plane."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_default_timeout(6000);page.on("dialog",lambda d:d.accept())
        page.set_content(inline_html(expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        scene=doc['scene3d'];scene['options'].update(fixRegion=True,fixedBounds={a+e:v for a in 'xyz' for e,v in [('Min',-1),('Max',1)]},yaw=90,pitch=0,projection='perspective',zoom=.5)
        scene['geometry']=[{'id':i,'type':'point','xyz':p,'hidden':True} for i,p in zip('abc',[[0,-.5,-.5],[0,.5,-.5],[4,0,.5]])]+[{'id':'tri','type':'triangle','refs':list('abc')}]
        page.locator('#open-file').set_input_files({'name':'clip.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.locator('[data-geometry3d-outline="tri"]').wait_for(state='attached')
        fill=page.locator('[data-geometry3d-fill="tri"]')
        assert fill.count()==1,'Clipped triangle lost its filled interior'
        pos=fill.evaluate('''f=>{const p=Array.from(f.points);const q=new DOMPoint(p.reduce((s,v)=>s+v.x,0)/p.length,p.reduce((s,v)=>s+v.y,0)/p.length).matrixTransform(f.getScreenCTM());return [q.x,q.y]}''')
        page.locator('#geometry3d-tool').select_option('select', force=True);page.mouse.click(*pos)
        assert page.locator('[data-spatial-id="tri"]').evaluate("n=>n.classList.contains('selected')"),'Visible clipped triangle not selectable'
        # A clipped label anchor must not erase the visible measurement stroke.
        scene['geometry']=[{'id':'a','type':'point','xyz':[0,-.2,0],'hidden':True},{'id':'b','type':'point','xyz':[8,.2,0],'hidden':True},{'id':'distance','type':'distanceMeasurement','refs':['a','b']}]
        page.locator('#open-file').set_input_files({'name':'measure.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.locator('line[data-geometry3d-measurement="distance"]').wait_for(state='attached')
        assert page.locator('text[data-geometry3d-measurement="distance"]').count()==0
        assert not errors,errors
        print('PASS: Spatial clipped triangle fill and interior picking verified')
    finally: browser.close()
