"""A pending camera frame must not accept a spatial construction click."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium
with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_default_timeout(12000)
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        page.locator('#plot-mode').select_option('surface3d')
        page.locator('#command').fill('0')
        page.locator('#command-form button').click()
        def settled():page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
        settled()
        page.locator('#geometry3d-tool').select_option('point', force=True)
        # Camera edit and synthetic pointer dispatch in the same JS task:
        # the animation-frame callback cannot have installed the new frame yet.
        result=page.evaluate('''()=>{const yaw=document.querySelector('#scene3d-yaw');yaw.value='122';yaw.dispatchEvent(new Event('change',{bubbles:true}));const d=document.querySelector('#drawing'),r=d.getBoundingClientRect();for(const type of ['pointerdown','pointerup'])d.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerId:7,pointerType:'mouse',button:0,clientX:r.x+r.width*.5,clientY:r.y+r.height*.5}));return {toast:document.querySelector('#toast').textContent,count:(JSON.parse(window.__round36Snapshot()).scene3d.geometry||[]).length};}''')
        assert result['count']==0,result
        assert 'current 3D view' in result['toast'],result
        settled()
        box=page.locator('#drawing').bounding_box();page.mouse.click(box['x']+box['width']*.5,box['y']+box['height']*.5)
        assert len(json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry'])==1
        settled()
        # Preview disappears on canvas exit without consuming draft or history.
        page.locator('#geometry3d-tool').select_option('segment', force=True);page.mouse.click(box['x']+box['width']*.5,box['y']+box['height']*.5);settled()
        page.mouse.move(box['x']+box['width']*.5+50,box['y']+box['height']*.5+40);settled()
        # Use a synthetic pointerleave to avoid moving across unrelated controls.
        page.locator('[data-geometry3d-preview]').first.wait_for(state='attached')
        page.locator('#drawing').dispatch_event('pointerleave');settled()
        page.locator('[data-geometry3d-preview]').first.wait_for(state='detached')
        assert not errors,errors
        print('Pending camera click rejected, settled click accepted, draft preview cleared')
    finally:browser.close()
