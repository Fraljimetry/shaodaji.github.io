"""Placement guide and exact preview; changing depth retains valid operands."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
        page.locator('#scene3d-enable').check()
        tool = page.locator('#geometry3d-tool')
        tool.select_option('segment', force=True)
        guide = page.locator('[data-spatial-placement]')
        guide.wait_for(state='attached')
        b = page.locator('#drawing').bounding_box()
        x, y = b['x']+b['width']/2, b['y']+b['height']/2
        def geometry(): return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d'].get('geometry', [])
        def preview(px, py):
            page.mouse.move(px, py)
            marker = page.locator('[data-spatial-placement-point]')
            marker.wait_for(state='attached')
            return json.loads(marker.get_attribute('data-spatial-placement-point'))
        first = preview(x, y)
        assert first[2] == 0 and not geometry()
        page.mouse.click(x, y)
        page.locator('#geometry3d-offset').fill('2')
        page.locator('#geometry3d-offset').dispatch_event('change')
        page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
        page.locator('[data-geometry3d-draft]').wait_for(state='attached')
        second = preview(x+80, y+35)
        assert second[2] == 2 and not geometry(), second
        page.mouse.click(x+80, y+35)
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry.length===3")
        points = [o['xyz'] for o in geometry() if o['type']=='point']
        assert [o['pointLabel'] for o in geometry() if o['type']=='point']==['A','B']
        segment=next(o for o in geometry() if o['type']=='segment')
        assert segment['displayLabel']=='s_1'
        for o in geometry():
            page.locator(f'svg[data-geometry3d-label="{o["id"]}"]').wait_for(state='attached')
        assert points == [first, second], (points, first, second)
        tool.select_option('camera', force=True)
        guide.wait_for(state='detached')
        assert not errors, errors
        print('UX01 Chromium: plane guide, exact preview, depth change, retained draft, commit and cleanup verified')
    finally: browser.close()
