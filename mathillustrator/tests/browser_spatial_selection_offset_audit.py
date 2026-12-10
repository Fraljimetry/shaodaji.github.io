"""Selection and dragging existing points must not depend on new-point offset."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium
with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(6000)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        def state(): return json.loads(page.evaluate('window.__round36Snapshot()'))
        canvas=page.locator('#drawing').bounding_box();x=canvas['x']+canvas['width']/2;y=canvas['y']+canvas['height']/2
        page.locator('#geometry3d-tool').select_option('segment', force=True);page.mouse.click(x-80,y);page.mouse.click(x+80,y)
        page.locator('[data-spatial-id="g3"]').wait_for()
        original=state()['scene3d']['geometry']
        def point(id):
            b=page.locator(f'[data-geometry3d-point="{id}"]').bounding_box();return b['x']+b['width']/2,b['y']+b['height']/2
        page.locator('[data-geometry3d-point="g1"]').wait_for(state='attached')
        page.locator('#geometry3d-tool').select_option('select', force=True)
        offset=page.locator('#geometry3d-offset');offset.fill('');offset.press('Tab')
        a,b=point('g1'),point('g2');page.mouse.click(*[(u+v)/2 for u,v in zip(a,b)])
        assert page.locator('[data-spatial-id="g3"]').evaluate("n=>n.classList.contains('selected')"),'Invalid offset blocked segment selection'
        page.mouse.move(*a);page.mouse.down();page.mouse.move(a[0]-35,a[1]+25,steps=5);page.mouse.up()
        items=state()['scene3d']['geometry'];assert items[0]['xyz']!=original[0]['xyz'] and items[0]['xyz'][2]==original[0]['xyz'][2] and items[1]==original[1],items
        assert not errors,errors
        print('Spatial selection and existing-point drag independent of invalid construction offset: verified')
    finally: browser.close()
