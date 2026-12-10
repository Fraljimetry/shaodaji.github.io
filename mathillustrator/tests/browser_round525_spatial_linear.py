"""Real Chromium point placement and drag with existing camera controls."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(15000)
        errors=[]
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
        page.locator('#scene3d-enable').check()
        def state(): return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']
        def settled(): page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
        settled()
        canvas=page.locator('#drawing')
        b=canvas.bounding_box(); x=b['x']+b['width']/2; y=b['y']+b['height']/2
        for i,tool in enumerate(['segment','line','ray','arrow']):
            page.locator('#geometry3d-tool').select_option(tool, force=True)
            page.mouse.click(x,y);settled()
            page.locator('[data-geometry3d-draft]').wait_for(state='attached')
            page.mouse.click(x+65,y+30);page.wait_for_function(f"JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length === {3+i}");settled()
            assert len(state()['geometry'])==3+i
            assert state()['geometry'][-1]['refs']==['g1','g2']
            assert page.locator('[data-geometry3d-linear]').count()==i+1
        assert page.locator('[data-geometry3d-arrow]').count()==1
        before=page.locator('[data-geometry3d-linear="g3"]').get_attribute('x1')
        page.locator('#geometry3d-tool').select_option('select', force=True)
        page.mouse.move(x,y);page.mouse.down();page.mouse.move(x-35,y+20,steps=4);page.mouse.up();settled()
        assert page.locator('[data-geometry3d-linear="g3"]').get_attribute('x1')!=before
        page.locator('#undo').click();settled()
        assert page.locator('[data-geometry3d-linear="g3"]').get_attribute('x1')==before
        page.locator('#undo').click();settled();assert page.locator('[data-geometry3d-linear]').count()==3
        page.locator('#redo').click();settled();assert page.locator('[data-geometry3d-linear]').count()==4
        assert not errors,errors
        print('Round525 Chromium: four tools, shared endpoints, drag, undo and redo verified')
    finally: browser.close()
