"""Real Chromium: existing cross-section tool, exact/approximate properties and persistence."""
import json
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        page.set_default_timeout(8000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        html=inline_html(legacy_search_expanded=False,expose_state=True)
        hook='window.__round36Snapshot=()=>JSON.stringify(doc);'
        assert html.count(hook)==1
        html=html.replace(hook,hook+'window.__sectionFrameReady=()=>!frame&&!sceneRenderPending&&spatialFrameCurrent();',1)
        page.set_content(html,wait_until='load')
        page.locator('#scene3d-enable').check()
        def state(): return json.loads(page.evaluate('window.__round36Snapshot()'))
        def objects(): return state()['scene3d']['geometry']
        def load(doc):
            page.locator('#open-file').set_input_files({'name':'sections.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
            page.wait_for_function('n=>JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length===n',arg=len(doc['scene3d']['geometry']))
        def outline(id): return page.locator(f'[data-geometry3d-outline="{id}"]')
        def pos(id,fraction):
            page.wait_for_function('window.__sectionFrameReady?.()===true')
            loc=outline(id);loc.wait_for(state='attached')
            return loc.evaluate('''(el,f)=>{const p=el.getPointAtLength(el.getTotalLength()*f);const q=new DOMPoint(p.x,p.y).matrixTransform(el.getScreenCTM());return [q.x,q.y]}''',fraction)
        doc=state();points=[[-2,0,-2],[-2,0,2],[-.75,0,-2],[2,0,-2],[2,0,2],[3.25,0,-2],[0,-2,0],[0,2,0],[2,0,0]]
        doc['scene3d']['geometry']=[{'id':f'p{i}','type':'point','xyz':p} for i,p in enumerate(points)]+[
          {'id':'cyl','type':'cylinder','refs':['p0','p1','p2']},{'id':'cone','type':'cone','refs':['p3','p4','p5']},
          {'id':'plane','type':'plane','refs':['p6','p7','p8']}]
        load(doc)
        for solid in ('cyl','cone'):
            page.locator('#geometry3d-tool').select_option('crossSection', force=True)
            count=len(objects());page.mouse.click(*pos(solid,.15))
            assert page.locator(f'[data-spatial-id="{solid}"]').evaluate("el=>el.classList.contains('selected')"),page.locator('#toast').inner_text()
            page.mouse.click(*pos('plane',.35))
            assert len(objects())==count+1,objects()
            section=objects()[-1];assert section['type']=='crossSection' and section['refs']==[solid,'plane'],section
            outline(section['id']).wait_for(state='attached')
            assert page.locator(f'[data-geometry3d-fill="{section["id"]}"]').count()==1
            area=page.locator('#properties [data-property-label="Area (units²)"] input')
            area.wait_for(state='attached');assert float(area.input_value())>0
        before=state();page.locator('#undo').click();assert len(objects())==len(before['scene3d']['geometry'])-1
        page.locator('#redo').click();assert objects()==before['scene3d']['geometry']
        before['scene3d']['geometry'][8]['xyz'][2]=.5
        page.locator('#new').click();load(before)
        for section in objects()[-2:]:
            outline(section['id']).wait_for(state='attached')
            page.locator(f'[data-spatial-id="{section["id"]}"]').click()
            area=page.locator('#properties [data-property-label="Approx. area (units²)"] input');area.wait_for(state='attached');assert float(area.input_value())>0
        with page.expect_download() as pending: page.locator('#save').click()
        saved=json.loads(pending.value.path().read_bytes());assert saved['scene3d']['geometry']==objects()
        page.locator('#export-open').click()
        with page.expect_download() as pending: page.locator('#export-options button',has_text='SVG').click()
        svg=ET.fromstring(pending.value.path().read_bytes());ids={v.attrib.get('data-geometry3d-outline') for v in svg.iter()}
        assert {o['id'] for o in objects()[-2:]}.issubset(ids)
        page.locator('#new').click();load(saved);assert objects()==saved['scene3d']['geometry']
        assert not errors,errors
        print('Round651 Chromium PASS: cylinder/cone section creation, exact/approximate properties, undo/redo, SVG and save/reopen verified')
    finally: browser.close()
