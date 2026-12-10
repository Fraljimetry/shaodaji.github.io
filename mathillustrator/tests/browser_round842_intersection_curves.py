"""Exercise the unified intersection palette through actual canvas clicks."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.set_default_timeout(10000)
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('dialog', lambda dialog: dialog.accept())
        html = inline_html(legacy_search_expanded=False, expose_state=True)
        hook = 'window.__round36Snapshot=()=>JSON.stringify(doc);'
        assert html.count(hook) == 1
        html = html.replace(hook, hook+'window.__intersectionFrameReady=()=>!frame&&!sceneRenderPending&&spatialFrameCurrent();', 1)
        page.set_content(html, wait_until='load')
        page.locator('#scene3d-enable').check()
        def state():
            return json.loads(page.evaluate('window.__round36Snapshot()'))
        def objects():
            return state()['scene3d']['geometry']
        def pos(id, fraction):
            page.wait_for_function('window.__intersectionFrameReady?.()===true')
            loc = page.locator(f'[data-geometry3d-linear="{id}"], [data-geometry3d-outline="{id}"]').first
            loc.wait_for(state='attached')
            return loc.evaluate('''(el,f)=>{const p=el.getPointAtLength(el.getTotalLength()*f);const q=new DOMPoint(p.x,p.y).matrixTransform(el.getScreenCTM());return [q.x,q.y]}''', fraction)
        doc = state()
        pts = [[-2,-2,0],[2,-2,0],[-2,2,0],[0,-2,-2],[0,2,-2],[0,-2,2],[3,-2,0],[3,2,0]]
        doc['scene3d']['geometry'] = [{'id':f'p{i}','type':'point','xyz':p,'hidden':True} for i,p in enumerate(pts)] + [
            {'id':'plane1','type':'plane','refs':['p0','p1','p2']},
            {'id':'plane2','type':'plane','refs':['p3','p4','p5']},
            {'id':'segment','type':'segment','refs':['p6','p7']}]
        page.locator('#open-file').set_input_files({'name':'curves.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.wait_for_function('JSON.parse(window.__round36Snapshot()).scene3d.geometry.length===11')
        tool = page.locator('[data-spatial-tool="intersectionCurve"]')
        for first, second in [('plane1','plane2'),('plane2','plane1')]:
            tool.click()
            page.mouse.click(*pos(first, .12))
            assert page.locator(f'[data-spatial-id="{first}"]').evaluate("e=>e.classList.contains('selected')"), first
            page.mouse.click(*pos(second, .2))
            assert len(objects()) == 12, objects()
            result = objects()[-1]
            assert result['type'] == 'planeIntersection' and result['refs'] == [first,second], result
            page.locator('#undo').click()
            assert len(objects()) == 11
            page.locator('#redo').click()
            assert objects()[-1] == result
            page.locator('#undo').click()
        assert not errors, errors
        print('Unified intersection curve: plane-plane canvas selection, both orders, undo/redo verified: PASS')
    finally:
        browser.close()
