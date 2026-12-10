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
        for kind in ('planeSphereCircle','sphereSphereCircle'):
            doc = state()
            pts = [[-3,-3,0],[3,-3,0],[-3,3,0],[-1,0,0],[-1,2,0],[1,0,0],[1,2,0],[4,-2,0],[4,2,0]]
            doc['scene3d']['geometry'] = [{'id':f'p{i}','type':'point','xyz':p,'hidden':True} for i,p in enumerate(pts)] + [
                {'id':'a','type':'plane','refs':['p0','p1','p2']} if kind=='planeSphereCircle' else {'id':'a','type':'sphere','refs':['p3','p4']},
                {'id':'b','type':'sphere','refs':['p5','p6']},
                {'id':'bad','type':'segment','refs':['p7','p8']}]
            page.locator('#open-file').set_input_files({'name':'mixed.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
            page.wait_for_function('JSON.parse(window.__round36Snapshot()).scene3d.geometry.length===12')
            tool = page.locator('[data-spatial-tool="intersectionCurve"]')
            def pick(id):
                for f in (.12,.25,.4,.55,.7,.85,.95):
                    page.mouse.click(*pos(id,f))
                    if page.locator(f'[data-spatial-id="{id}"]').evaluate("e=>e.classList.contains('selected')"):
                        return
                raise AssertionError('Could not select '+id)
            for first,second in [('a','b'),('b','a')]:
                tool.click()
                pick(first)
                page.mouse.click(*pos('bad',.5))
                assert len(objects())==12
                assert page.locator(f'[data-spatial-id="{first}"]').evaluate("e=>e.classList.contains('selected')")
                page.mouse.click(*pos(second,.25))
                assert len(objects())==13, (kind, first,objects())
                result=objects()[-1]
                assert result['type']==kind and set(result['refs'])=={'a','b'},result
                page.locator('#undo').click()
                assert len(objects())==12
                page.locator('#redo').click()
                assert objects()[-1]==result
                page.locator('#undo').click()
            print(kind+' both orders and incompatible operand recovery verified: PASS',flush=True)
        assert not errors, errors
    finally:
        browser.close()
