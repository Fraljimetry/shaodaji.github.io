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
        pts = [[-2,0,0],[2,0,0],[0,-2,0],[0,2,0]]
        doc['scene3d']['geometry'] = [{'id':f'p{i}','type':'point','xyz':p,'hidden':True} for i,p in enumerate(pts)] + [
            {'id':'l1','type':'segment','refs':['p0','p1']},
            {'id':'l2','type':'segment','refs':['p2','p3']}]
        page.locator('#open-file').set_input_files({'name':'intersection.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.wait_for_function('JSON.parse(window.__round36Snapshot()).scene3d.geometry.length===6')
        tool = page.locator('[data-spatial-tool="intersectionPoints"]')
        for first, second in [('l1','l2'),('l2','l1')]:
            tool.click()
            page.mouse.click(*pos(first, .2))
            assert page.locator(f'[data-spatial-id="{first}"]').evaluate("e=>e.classList.contains('selected')")
            page.mouse.click(*pos(second, .2))
            assert len(objects()) == 7, objects()
            result = objects()[-1]
            assert result['type'] == 'lineIntersection' and result['refs'] == [first,second], result
            page.locator('#undo').click()
            assert len(objects()) == 6
            page.locator('#redo').click()
            assert objects()[-1] == result
            page.locator('#undo').click()
            assert len(objects()) == 6
        # A two-result construction must be one history boundary, not two.
        doc = state()
        doc['scene3d']['geometry'] = [
            {'id':'p0','type':'point','xyz':[-3,0,0],'hidden':True},
            {'id':'p1','type':'point','xyz':[3,0,0],'hidden':True},
            {'id':'p2','type':'point','xyz':[0,0,0],'hidden':True},
            {'id':'p3','type':'point','xyz':[0,0,2],'hidden':True},
            {'id':'l1','type':'segment','refs':['p0','p1']},
            {'id':'s1','type':'sphere','refs':['p2','p3']}]
        page.locator('#open-file').set_input_files({'name':'branches.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry.some(o=>o.id==='s1')")
        before=state()
        tool.click()
        page.mouse.click(*pos('l1', .05))
        page.mouse.click(*pos('s1', .25))
        after=state()
        assert len(objects())==8, objects()
        assert {o['branch'] for o in objects()[-2:]}=={0,1}
        page.locator('#undo').click(); assert state()==before
        page.locator('#redo').click(); assert state()==after
        assert not errors, errors
        print('Unified intersection points: real canvas clicks, both orders, undo/redo verified: PASS')
    finally:
        browser.close()
