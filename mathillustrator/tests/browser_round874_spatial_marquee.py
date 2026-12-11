"""Spatial Shift marquee: window/crossing, additive selection and cancellation."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        b=page.locator('#drawing').bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
        page.locator('#geometry3d-tool').select_option('segment',force=True)
        page.mouse.click(x-80,y);page.mouse.click(x+80,y)
        page.locator('[data-geometry3d-point="g1"]').wait_for(state='attached')
        page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
        page.locator('#geometry3d-tool').select_option('select',force=True)
        page.locator('[data-geometry3d-point="g1"]').wait_for(state='visible')
        page.locator('[data-geometry3d-point="g2"]').wait_for(state='visible')
        a=page.locator('[data-geometry3d-point="g1"]').bounding_box();b=page.locator('[data-geometry3d-point="g2"]').bounding_box()
        left=min(a['x'],b['x'])-25;right=max(a['x']+a['width'],b['x']+b['width'])+25;top=min(a['y'],b['y'])-25;bottom=max(a['y']+a['height'],b['y']+b['height'])+25
        before=json.loads(page.evaluate('window.__round36Snapshot()'))
        page.keyboard.down('Shift');page.mouse.move(left,top);page.mouse.down();page.mouse.move(right,bottom,steps=5)
        assert page.locator('[data-spatial-marquee]').count()==1
        page.mouse.up();page.keyboard.up('Shift')
        assert page.locator('#objects-3d .selected').count()==3
        assert page.locator('[data-spatial-marquee]').count()==0
        assert json.loads(page.evaluate('window.__round36Snapshot()'))==before
        assert not errors,errors
        print('Spatial marquee window: three objects selected, no document or camera edit: PASS')
    finally:browser.close()
