"""Modifier selection cycles overlapping spatial strokes without changing geometry."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},has_touch=True)
        page.set_default_timeout(8000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        if not page.locator('#scene3d-enable').is_visible(): page.locator('#right-collapse').tap()
        page.locator('#scene3d-enable').check()
        if page.locator('body').evaluate("n=>n.classList.contains('mobile-right-open')"): page.locator('#right-collapse').tap()
        def state(): return json.loads(page.evaluate('window.__round36Snapshot()'))
        doc=state()
        doc['scene3d']['geometry']=[{'id':'a','type':'point','xyz':[-2,0,0],'hidden':True},{'id':'b','type':'point','xyz':[2,0,0],'hidden':True},{'id':'s1','type':'segment','refs':['a','b'],'showLabel':False},{'id':'s2','type':'segment','refs':['a','b'],'showLabel':False}]
        page.locator('#open-file').set_input_files({'name':'cycle.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        line=page.locator('[data-geometry3d-linear="s1"]').first
        line.wait_for(state='attached')
        pos=line.evaluate('n=>{const b=n.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]}')
        page.locator('#geometry3d-tool').select_option('select',force=True)
        before=state()['scene3d']['geometry']
        selected=[]
        for _ in range(3):
            page.keyboard.down('Control')
            page.mouse.click(*pos)
            page.keyboard.up('Control')
            selected.append(page.locator('#objects-3d .selected').get_attribute('data-spatial-id'))
        assert set(selected[:2])=={'s1','s2'} and selected[0]==selected[2],selected
        assert state()['scene3d']['geometry']==before
        # Exercise actual touch input via Chromium CDP, including a held tap.
        cdp=page.context.new_cdp_session(page)
        for _ in range(3):
            cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':pos[0],'y':pos[1]}]})
            page.wait_for_timeout(650)
            cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
            selected.append(page.locator('#objects-3d .selected').get_attribute('data-spatial-id'))
        assert set(selected[3:5])=={'s1','s2'} and selected[3]==selected[5],selected
        assert state()['scene3d']['geometry']==before
        # Two coincident translucent faces and a crossing stroke: each identity
        # must appear once, even when a face contributes multiple edge hits.
        doc=state();doc['scene3d']['geometry']=[{'id':i,'type':'point','xyz':p,'hidden':True} for i,p in zip('abcd',[[-3,-3,0],[3,-3,0],[0,3,0],[0,-1,0]])]+[{'id':'f1','type':'triangle','refs':list('abc'),'showLabel':False,'fillEnabled':True,'opacity':.4},{'id':'f2','type':'triangle','refs':list('abc'),'showLabel':False,'fillEnabled':True,'opacity':.4},{'id':'s','type':'segment','refs':['c','d'],'showLabel':False}]
        page.locator('#open-file').set_input_files({'name':'mixed.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        line=page.locator('[data-geometry3d-linear="s"]').first;line.wait_for(state='attached')
        pos=line.evaluate('n=>{const b=n.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]}')
        page.locator('#geometry3d-tool').select_option('select',force=True)
        before=state()['scene3d']['geometry'];selected=[]
        for _ in range(4):
            page.keyboard.down('Control');page.mouse.click(*pos);page.keyboard.up('Control')
            selected.append(page.locator('#objects-3d .selected').get_attribute('data-spatial-id'))
        assert set(selected[:3])=={'s','f1','f2'} and selected[0]==selected[3],selected
        assert state()['scene3d']['geometry']==before
        assert not errors,errors
        print('UX02: overlapping stroke cycle and geometry preservation verified')
    finally: browser.close()
