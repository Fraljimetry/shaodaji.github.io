"""Midpoint construction, dependent snapping, movement and history in Chromium."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False, expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        def geometry(): return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d'].get('geometry',[])
        def settled(): page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
        def center(id):
            b=page.locator(f'[data-geometry3d-point="{id}"]').bounding_box()
            return b['x']+b['width']/2,b['y']+b['height']/2
        settled()
        b=page.locator('#drawing').bounding_box(); x=b['x']+b['width']/2; y=b['y']+b['height']/2
        page.locator('#geometry3d-tool').select_option('midpoint', force=True)
        page.mouse.click(x,y);page.mouse.move(x+100,y+40)
        page.locator('[data-geometry3d-midpoint-preview]').wait_for(state='attached')
        assert not geometry()
        page.mouse.click(x+100,y+40)
        page.locator('[data-geometry3d-point="g3"]').wait_for(state='attached');settled()
        assert geometry()[2]=={'id':'g3','type':'midpoint','refs':['g1','g2']}
        page.locator('#geometry3d-tool').select_option('segment', force=True)
        page.mouse.click(*center('g3'));page.mouse.click(*center('g2'));settled()
        page.locator('[data-geometry3d-linear="g4"]').wait_for(state='attached')
        assert geometry()[3]['refs']==['g3','g2']
        page.locator('#geometry3d-tool').select_option('select', force=True)
        before=geometry(); mx,my=center('g3')
        page.mouse.move(mx,my);page.mouse.down();page.mouse.move(mx+30,my+20,steps=4);page.mouse.up();settled()
        assert geometry()==before
        px,py=center('g1');page.mouse.move(px,py);page.mouse.down();page.mouse.move(px-40,py+20,steps=4);page.mouse.up();settled()
        assert geometry()[0]['xyz']!=before[0]['xyz']
        assert center('g3')!=(mx,my)
        page.locator('#undo').click();settled();assert geometry()==before
        page.locator('#redo').click();settled();assert geometry()[0]['xyz']!=before[0]['xyz']
        assert not errors,errors
        print('Round530 Chromium: midpoint preview, dependencies, snapping, drag protection and history verified')
    finally: browser.close()
