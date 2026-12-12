"""Real canvas selection in either operand order for line–plot intersections."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(10000)
        errors=[]
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('dialog', lambda d: d.accept())
        hook='window.__round36Snapshot=()=>JSON.stringify(doc);'
        html=inline_html(legacy_search_expanded=False,expose_state=True)
        assert html.count(hook)==1
        html=html.replace(hook,hook+'''window.__intersectionFrameReady=()=>!frame&&!sceneRenderPending&&spatialFrameCurrent();
        window.__plotIntersectionHit=()=>{const svg=$('drawing'),scene=doc.scene3d,camera=spatialCamera(scene),bounds=scene.options.fixRegion===true?scene.options.fixedBounds:scene3DBounds(scene),rect=svg.getBoundingClientRect();
        for(let y=20;y<rect.height-20;y+=8)for(let x=20;x<rect.width-20;x+=8)if(pickSpatialPlots(x,y).length&&!pickSpatialRelationReference(scene.geometry,camera,bounds,x,y,'intersectionPoints',[])){const p=new DOMPoint(x,y).matrixTransform(svg.getScreenCTM());return [p.x,p.y];}return null;};''',1)
        page.set_content(html,wait_until='load')
        page.locator('#scene3d-enable').check()
        state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        page.locator('#plot-mode').select_option('surface3d')
        page.locator('#command').fill('0');page.locator('#command').press('Enter')
        doc=state();plot=doc['scene3d']['plots'][0]
        doc['scene3d']['geometry']=[{'id':'a','type':'point','xyz':[0,0,-2],'hidden':True},{'id':'b','type':'point','xyz':[0,0,2],'hidden':True},{'id':'l','type':'segment','refs':['a','b']}]
        page.locator('#open-file').set_input_files({'name':'intersection.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.wait_for_function('JSON.parse(window.__round36Snapshot()).scene3d.geometry.length===3')
        def ready():page.wait_for_function('window.__intersectionFrameReady()')
        def pos(kind):
            ready()
            if kind=='plot':
                p=page.evaluate('window.__plotIntersectionHit()');assert p is not None;return p
            loc=page.locator('[data-geometry3d-linear="l"]').first
            return loc.evaluate('''el=>{const p=el.getPointAtLength(el.getTotalLength()*.25);const q=new DOMPoint(p.x,p.y).matrixTransform(el.getScreenCTM());return [q.x,q.y]}''')
        for first,second in [('plot','line'),('line','plot')]:
            page.locator('[data-spatial-tool="intersectionPoints"]').click()
            page.mouse.click(*pos(first))
            ready()
            assert page.locator('#geometry3d-progress').inner_text().startswith('1 of 2'),page.locator('#geometry3d-progress').inner_text()
            target=pos(second)
            page.mouse.move(*target)
            ready()
            page.locator('[data-geometry3d-relation-preview="true"]').first.wait_for(state="attached")
            assert len(state()["scene3d"]["geometry"])==3
            page.mouse.click(*target)
            objects=state()['scene3d']['geometry'];assert len(objects)==4,objects
            result=objects[-1];assert result['type']=='linePlotIntersection' and result['plotId']==plot['id'] and result['refs']==['l'],result
            page.locator('#undo').click();assert len(state()['scene3d']['geometry'])==3
            page.locator('#redo').click();assert state()['scene3d']['geometry'][-1]==result
            page.locator('#undo').click()
        assert not errors,errors
        print('Plot-first and line-first canvas intersections, progress, undo/redo verified')
    finally:browser.close()
