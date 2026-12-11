import json
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        errors=[]
        page.on('dialog',lambda d:d.accept())
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True).replace("window.__round36Snapshot=()=>JSON.stringify(doc);", "window.__round36Snapshot=()=>JSON.stringify(doc);window.__polyFrameReady=()=>!frame&&!sceneRenderPending&&spatialFrameCurrent();"),wait_until='load')
        page.locator('#scene3d-enable').check()
        algebra=page.locator('#unified-algebra-input')
        for definition in ['A=(0,0,0)','B=(2,0,0)','C=(0,2,0)','D=(0,0,2)','P=Polytope(A,B,C,D)']:
            algebra.fill(definition);algebra.press('Enter')
        objects=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry']
        assert objects()[-1]['type']=='polytope',objects()
        page.locator('[data-spatial-id="g5"]').click()
        assert 'Vertices' in page.locator('#properties').inner_text()
        assert 'Volume' in page.locator('#properties').inner_text()
        assert page.locator('[data-geometry3d-fill="g5"]').count()>0
        page.locator('#undo').click();assert len(objects())==4, objects()
        page.locator('#redo').click();assert len(objects())==5
        assert page.locator('[data-spatial-tool="polytope"]').count()==1
        assert page.locator('[data-spatial-tool="polytope"] svg path').get_attribute("d")=="M2 8L8 2L20 3L24 10L15 13L6 12ZM2 8L6 12L5 21L1 16ZM6 12L15 13L18 24L5 21ZM15 13L24 10L24 19L18 24Z"
        # Fresh project: exercise the actual palette and pointer construction.
        page.set_default_timeout(8000)
        page.locator('#new').click()
        if not page.locator('#scene3d-enable').is_checked(): page.locator('#scene3d-enable').check()
        for definition in ['O=(0,0,0)','A=(2,0,0)','B=(0,2,0)','C=(0,0,2)']:
            algebra.fill(definition);algebra.press('Enter')
        def click_point(id):
            page.wait_for_function("window.__polyFrameReady?.()===true")
            node=page.locator(f'[data-geometry3d-point="{id}"]')
            node.wait_for(state='attached')
            p=node.evaluate("e=>{const p=new DOMPoint(+e.getAttribute('cx'),+e.getAttribute('cy')).matrixTransform(e.getScreenCTM());return [p.x,p.y]}")
            page.mouse.click(*p)
        page.locator('[data-spatial-tool="polytope"]').click()
        for id in ['g1','g2','g3']: click_point(id)
        page.wait_for_function("document.querySelector('#geometry3d-progress').textContent.includes('3 points selected (minimum 4)')")
        page.locator('#geometry3d-back').click()
        assert len(objects())==4, objects()
        page.wait_for_function("document.querySelector('#geometry3d-progress').textContent.includes('2 points selected')")
        for id in ['g3','g4']: click_point(id)
        page.wait_for_function("document.querySelector('#geometry3d-progress').textContent.includes('4 points selected')")
        page.locator('#geometry3d-finish').click()
        assert objects()[-1]['type']=='polytope' and objects()[-1]['refs']==['g1','g2','g3','g4'],objects()
        # Undo so all defining points are again unoccluded.
        page.locator('#undo').click()
        page.locator('[data-spatial-tool="regularSolid"]').click()
        for id in ['g1','g2','g3']: click_point(id)
        assert objects()[-1]['type']=='regularSolid',objects()
        if not page.locator('#properties [data-property-label="Solid type"]').count(): page.locator('[data-spatial-id="g5"]').click()
        kind=page.locator('#properties [data-property-label="Solid type"] select')
        kind.select_option('cube')
        assert objects()[-1]['solidKind']=='cube'
        assert page.locator('[data-geometry3d-fill="g5"]').count()>0
        with page.expect_download() as pending: page.locator('#save').click()
        saved=json.loads(pending.value.path().read_bytes())
        assert saved['scene3d']['geometry']==objects()
        page.locator('#export-open').click()
        with page.expect_download() as pending: page.locator('#export-options button',has_text='SVG').click()
        svg=ET.fromstring(pending.value.path().read_bytes())
        assert any(e.attrib.get('data-geometry3d-fill')=='g5' for e in svg.iter())
        page.locator('#new').click()
        page.locator('#open-file').set_input_files({'name':'regular.json','mimeType':'application/json','buffer':json.dumps(saved).encode()})
        page.wait_for_function("()=>JSON.parse(window.__round36Snapshot()).scene3d.geometry?.some(o=>o.solidKind==='cube')")
        assert objects()==saved['scene3d']['geometry']
        assert not errors,errors
        print('Polytope programmable construction, rendering, properties and history verified')
    finally:browser.close()
