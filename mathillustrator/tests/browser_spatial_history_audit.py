"""Spatial undo interrupts a pending gesture before navigating history."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(15000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        def state(): return json.loads(page.evaluate('window.__round36Snapshot()'))
        def settled(): page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
        page.locator('#scene3d-enable').check();settled()
        page.locator('#geometry3d-tool').select_option('point', force=True)
        b=page.locator('#drawing').bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
        page.mouse.click(x,y);settled()
        original=state();assert len(original['scene3d']['geometry'])==1
        page.locator('#geometry3d-tool').select_option('select', force=True)
        page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+45,y+25,steps=4)
        page.locator('#undo').evaluate('(el)=>el.click()')
        assert state()==original,'Undo during an active spatial drag must cancel it, not consume history'
        page.mouse.up();settled();assert state()==original,'Canceled pointer release changed the document'
        page.locator('#undo').click();settled();assert len(state()['scene3d'].get('geometry',[]))==0
        page.locator('#redo').click();settled();assert state()==original
        assert page.locator('[data-spatial-id].selected').count()==0
        bad=json.loads(json.dumps(original));bad['scene3d']['geometry'].append({'id':'bad','type':'segment','refs':['g1','missing']})
        page.locator('#open-file').set_input_files({'name':'bad.json','mimeType':'application/json','buffer':json.dumps(bad).encode()})
        page.wait_for_function("document.body.textContent.includes('Open failed:')")
        assert state()==original
        assert not errors,errors
        print('PASS: Spatial history: drag cancellation, undo/redo, selection reset and rejected import verified')
    finally: browser.close()
