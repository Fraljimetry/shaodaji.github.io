"""Spatial construction previews are transient, follow the pointer and cancel safely."""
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
        # Test free pointer movement, not snapping back onto earlier constructions.
        for setting in ['snap-anchors', 'snap-objects']:
            page.locator('#'+setting).uncheck(force=True)
        settled()
        canvas=page.locator('#drawing')
        b=canvas.bounding_box(); x=b['x']+b['width']/2; y=b['y']+b['height']/2
        for tool in ['segment','line','ray','arrow']:
            page.locator('#geometry3d-tool').select_option(tool, force=True)
            before=state()
            page.mouse.click(x,y);settled()
            page.mouse.move(x+65,y+30);settled()
            preview=page.locator('[data-geometry3d-preview]')
            preview.wait_for(state='attached')
            first=preview.evaluate('(e)=>[e.getAttribute("x1"),e.getAttribute("y1"),e.getAttribute("x2"),e.getAttribute("y2")]')
            page.mouse.move(x+90,y+45);settled()
            page.wait_for_function('(old)=>{const e=document.querySelector("[data-geometry3d-preview]");return !!e&&["x1","y1","x2","y2"].some((k,i)=>Math.abs(Number(e.getAttribute(k))-Number(old[i]))>0.01)}',arg=first)
            assert state()==before
            page.keyboard.press('Escape');settled()
            preview.wait_for(state='detached')
            assert state()==before
            page.locator('#geometry3d-tool').select_option(tool, force=True)
            page.mouse.click(x,y);page.mouse.move(x+65,y+30);settled()
            preview.wait_for(state='attached')
            page.mouse.click(x+65,y+30);settled()
            preview.wait_for(state='detached')
            assert len(state()['geometry'])==(len(before.get('geometry',[]))+ (3 if not before.get('geometry') else 1))
        assert not errors,errors
        print('Round527 Chromium: four transient previews, pointer movement, cancellation and commit verified')
    finally: browser.close()
