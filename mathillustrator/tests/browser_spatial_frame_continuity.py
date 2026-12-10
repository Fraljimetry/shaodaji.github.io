"""Real creation, parent edit, constrained drag and persistence of an anchored derived-circle point."""
import json
import math
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900}, accept_downloads=True)
        page.set_default_timeout(12000)
        page.on('dialog', lambda d: d.accept())
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
        page.locator('#scene3d-enable').check()
        snapshot = lambda: json.loads(page.evaluate('window.__round36Snapshot()'))
        geometry = lambda: snapshot()['scene3d']['geometry']
        obj = lambda id: next(o for o in geometry() if o['id']==id)
        doc = snapshot()
        doc['scene3d']['geometry'] = [
            {'id': id, 'type': 'point', 'xyz': xyz, 'hidden': True}
            for id, xyz in [('a',[0,0,0]),('u',[1,0,-.0199]),('v',[0,1,-.02]),('r',[2,0,0])]
        ] + [
            {'id':'plane','type':'plane','refs':['a','u','v'],'hidden':True},
            {'id':'sphere','type':'sphere','refs':['a','r'],'hidden':True},
            {'id':'ring','type':'planeSphereCircle','refs':['plane','sphere']}
        ]
        page.locator('#open-file').set_input_files({'name':'frame.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        outline = page.locator('[data-geometry3d-outline="ring"]')
        outline.wait_for(state='attached')
        def at(fraction):
            return outline.evaluate('''(el,t)=>{const p=el.getPointAtLength(el.getTotalLength()*t),q=new DOMPoint(p.x,p.y).matrixTransform(el.getScreenCTM());return [q.x,q.y]}''', fraction)
        page.locator('#geometry3d-tool').select_option('pointOnObject', force=True)
        page.mouse.click(*at(.27))
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry.length===8")
        q = geometry()[-1];qid=q['id'];anchor=q['frameNormal']
        assert q['refs']==['ring'] and abs(math.hypot(*anchor)-1)<1e-10,q
        point = page.locator(f'[data-geometry3d-point="{qid}"]')
        point.wait_for(state='visible')
        def point_xy():
            point.wait_for(state='visible')
            b=point.bounding_box();assert b is not None
            return b['x']+b['width']/2,b['y']+b['height']/2
        before=point_xy()
        page.locator('[data-spatial-id="u"]').click()
        page.evaluate("window.__frameBeforeParentEdit=document.querySelector('#drawing').firstElementChild")
        z=page.locator('#properties [data-property-label="Z"] input')
        z.fill('-.0201');z.press('Tab')
        page.wait_for_function("document.querySelector('#drawing').firstElementChild!==window.__frameBeforeParentEdit && !document.querySelector('#render-info').textContent.includes('rendering')")
        assert obj('u')['xyz'][2]==-.0201
        assert math.dist(before,point_xy())<2,(before,point_xy())
        assert obj(qid)==q
        page.locator('#geometry3d-tool').select_option('select', force=True)
        page.mouse.move(*point_xy());page.mouse.down();page.mouse.move(*at(.61),steps=8);page.mouse.up()
        moved=obj(qid)
        assert moved['frameNormal']==anchor and abs(moved['parameters'][0]-q['parameters'][0])>.1,(q,moved)
        page.locator('#undo').click();assert obj(qid)==q
        page.locator('#redo').click();assert obj(qid)==moved
        before_save=snapshot()['scene3d']
        with page.expect_download() as pending:page.locator('#save').click()
        saved=json.loads(pending.value.path().read_bytes());assert saved['scene3d']==before_save
        page.locator('#new').click()
        page.locator('#open-file').set_input_files({'name':'anchored.json','mimeType':'application/json','buffer':json.dumps(saved).encode()})
        point.wait_for(state='visible')
        assert snapshot()['scene3d']==before_save
        assert not errors,errors
        print('Derived circle anchor: creation, continuous parent update, drag, undo/redo and save/reopen PASS')
    finally:
        browser.close()
