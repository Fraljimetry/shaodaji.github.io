"""Selected coincident point drag, modifier cycling, hidden candidate exclusion and undo."""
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
        def points(): return {o['id']:o['xyz'] for o in state()['scene3d']['geometry']}
        doc=state();doc['scene3d']['geometry']=[{'id':i,'type':'point','xyz':[0,0,0],**({'hidden':True} if i=='c' else {})} for i in 'abc']
        page.locator('#open-file').set_input_files({'name':'overlap.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        marker=page.locator('[data-geometry3d-point="a"]');marker.wait_for(state='attached')
        page.locator('#geometry3d-tool').select_option('select', force=True)
        page.locator('[data-spatial-id="a"]').click()
        b=marker.bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
        page.keyboard.down('Control');page.mouse.click(x,y);page.keyboard.up('Control')
        assert page.locator('[data-spatial-id="b"]').evaluate("n=>n.classList.contains('selected')")
        page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+40,y+25,steps=5);page.mouse.up()
        p=points();assert p['a']==p['c']==[0,0,0] and p['b']!=[0,0,0],p
        page.locator('#undo').click();assert all(v==[0,0,0] for v in points().values()),points()
        assert not errors,errors
        print('Round654 Chromium: overlap cycle, selected-point drag, hidden exclusion and undo verified')
    finally: browser.close()
