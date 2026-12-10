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
        page.locator('#geometry3d-tool').select_option('point', force=True)
        canvas=page.locator('#drawing')
        b=canvas.bounding_box(); x=b['x']+b['width']/2; y=b['y']+b['height']/2
        page.mouse.click(x,y)
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length === 1")
        settled()
        assert max(map(abs,state()['geometry'][0]['xyz']))<1e-7,state()
        page.locator('#geometry3d-tool').select_option('select', force=True)
        page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+40,y+25,steps=5);page.mouse.up()
        settled()
        moved=state()['geometry'][0]['xyz']; assert abs(moved[0])+abs(moved[1])>.1 and abs(moved[2])<1e-8,moved
        page.locator('#undo').click();settled();assert max(map(abs,state()['geometry'][0]['xyz']))<1e-7
        page.locator('#redo').click();settled();assert state()['geometry'][0]['xyz']==moved
        page.locator('#geometry3d-tool').select_option('camera', force=True)
        yaw=state()['options']['yaw'];page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+25,y+10);page.mouse.up();settled()
        assert state()['options']['yaw']!=yaw and state()['geometry'][0]['xyz']==moved
        assert page.locator('[data-geometry3d-point]').count()==1
        assert not errors,errors
        print('Round524 Chromium: create, drag, undo, redo, camera and point rendering verified')
    finally: browser.close()
