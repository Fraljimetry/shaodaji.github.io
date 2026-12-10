"""Spatial draft, camera and touch interruption preserve document history."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium
with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(10000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        def state(): return json.loads(page.evaluate('window.__round36Snapshot()'))
        def tool(name): page.locator('#geometry3d-tool').select_option(name, force=True)
        def key(name):
            page.evaluate("document.activeElement.blur()")
            page.keyboard.press(name)
        page.locator('#scene3d-enable').check()
        b=page.locator('#drawing').bounding_box(); x=b['x']+b['width']/2;y=b['y']+b['height']/2
        tool('point');page.mouse.click(x,y)
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length===1")
        original=state()
        tool('segment');page.mouse.click(x+40,y+20)
        page.locator('[data-geometry3d-draft]').wait_for(state='attached')
        page.locator('#undo').evaluate('(el)=>el.click()')
        assert state()==original,'Undo consumed history during spatial draft'
        page.locator('[data-geometry3d-draft]').wait_for(state='detached')
        tool('select');page.mouse.move(x+140,y+100);page.mouse.down();page.mouse.move(x+200,y+120,steps=5)
        assert state()['scene3d']['options']['yaw']!=original['scene3d']['options']['yaw']
        key('Escape');page.mouse.up()
        assert state()==original,'Escape did not cancel camera preview'
        page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+45,y+25,steps=4)
        key('Escape');page.mouse.up()
        assert state()==original,'Escape did not cancel spatial point drag'
        page.locator('#undo').evaluate('(el)=>el.click()')
        assert not state()['scene3d'].get('geometry')
        page.locator('#redo').evaluate('(el)=>el.click()')
        assert state()==original
        assert not errors,errors
        print('Spatial draft, camera and drag interruption: verified')
    finally: browser.close()
