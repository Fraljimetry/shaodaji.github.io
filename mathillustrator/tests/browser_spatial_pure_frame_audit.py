"""Retained camera projection must also guard geometry-only scenes."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.set_default_timeout(10000)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
        page.locator('#scene3d-enable').check()
        page.locator('#geometry3d-tool').select_option('point', force=True)
        canvas = page.locator('#drawing')
        box = canvas.bounding_box()
        x, y = box['x'] + box['width']/2, box['y'] + box['height']/2
        page.mouse.click(x-60, y)
        page.locator('[data-geometry3d-point="g1"]').wait_for(state='attached')
        state = lambda: json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']
        before = state()['geometry']
        original_yaw = state()['options']['yaw']
        page.locator('#geometry3d-tool').select_option('camera', force=True)
        page.evaluate("window.__beforeOrbit=document.querySelector('#drawing').firstElementChild")
        page.mouse.move(x+100, y+80)
        page.mouse.down()
        page.mouse.move(x+180, y+100, steps=4)
        page.wait_for_function("document.querySelector('#drawing').firstElementChild!==window.__beforeOrbit && !document.querySelector('#render-info').textContent.includes('rendering')")
        assert state()['options']['yaw'] != original_yaw
        result = page.evaluate('''()=>{const d=document.querySelector('#drawing'),r=d.getBoundingClientRect();window.__oldPureFrame=d.firstElementChild;document.activeElement.blur();window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));const tool=document.querySelector('#geometry3d-tool');tool.value='point';tool.dispatchEvent(new Event('change',{bubbles:true}));for(const type of ['pointerdown','pointerup'])d.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerId:7,pointerType:'mouse',button:0,clientX:r.x+r.width*.5+60,clientY:r.y+r.height*.5}));return {toast:document.querySelector('#toast').textContent,count:JSON.parse(window.__round36Snapshot()).scene3d.geometry.length};}''')
        page.mouse.up()
        assert state()['options']['yaw'] == original_yaw
        assert result['count'] == len(before), result
        assert 'current 3D view' in result['toast'], result
        page.wait_for_function("document.querySelector('#drawing').firstElementChild!==window.__oldPureFrame && !document.querySelector('#render-info').textContent.includes('rendering')")
        page.mouse.click(x+60,y)
        assert len(state()['geometry']) == len(before)+1, state()
        assert state()['geometry'][0] == before[0]
        assert not errors, errors
        print('Pure spatial camera frame: stale click rejected and current click accepted PASS')
    finally:
        browser.close()
