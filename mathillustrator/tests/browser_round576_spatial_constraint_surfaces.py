"""Portable browser coverage for plane, circle and sphere constrained points."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        for kind in ('plane', 'circle', 'sphere'):
            page = browser.new_page(viewport={'width': 1440, 'height': 900})
            page.set_default_timeout(7000)
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
            page.locator('#scene3d-enable').check()
            page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
            b = page.locator('#drawing').bounding_box()
            x, y = b['x'] + b['width']/2, b['y'] + b['height']/2
            def objects():
                return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d'].get('geometry', [])
            def tool(name):
                page.locator('#geometry3d-tool').select_option(name, force=True)
            tool(kind)
            for dx, dy in ([(-65,-45), (65,-45)] if kind == 'sphere' else [(-65,-45), (65,-45), (65,45)]):
                page.mouse.click(x+dx, y+dy)
            parent = objects()[-1]
            assert parent['type'] == kind, objects()
            outline = page.locator(f'[data-geometry3d-outline="{parent["id"]}"]').first
            outline.wait_for(state='attached')
            if kind == 'circle':
                pos = outline.evaluate('el=>{const p=el.getPointAtLength(el.getTotalLength()*.37);const q=new DOMPoint(p.x,p.y).matrixTransform(el.getScreenCTM());return [q.x,q.y]}')
            elif kind == 'sphere':
                bb = outline.bounding_box(); pos = [bb['x']+bb['width']/2, bb['y']+bb['height']/2]
            else:
                pos = [x+10,y+10]
            tool('pointOnObject'); page.mouse.click(*pos)
            assert objects()[-1]['type'] == 'pointOnObject', (kind,objects())
            assert objects()[-1]['refs'] == [parent['id']], objects()
            assert not errors, errors
            print(f'{kind}: constrained creation verified', flush=True)
            page.close()
        print('PASS: plane, circle and sphere constrained creation')
    finally:
        browser.close()
