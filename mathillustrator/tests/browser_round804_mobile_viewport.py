"""Portable simulated visual-viewport contract; not a native keyboard test."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width':390,'height':844}, has_touch=True)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(inline_html(expose_state=True,legacy_search_expanded=False), wait_until='load')
        page.locator('#right-collapse').tap()
        page.locator('#scene3d-enable').check()
        page.locator('#right-collapse').tap()
        page.locator('#left-collapse').tap()
        entry = page.locator('#unified-algebra-input')
        entry.tap(); entry.fill('P=(1,2,3)')
        def viewport(height, scale):
            page.evaluate('''([h,s])=>{const v=window.visualViewport;Object.defineProperty(v,'height',{configurable:true,get:()=>h});Object.defineProperty(v,'scale',{configurable:true,get:()=>s});v.dispatchEvent(new Event('resize'));}''',[height,scale])
        def css_height():
            return page.evaluate("document.documentElement.style.getPropertyValue('--mi-visible-height')")
        for w,h,visible in [(390,844,360),(844,390,240),(320,640,300)]:
            page.set_viewport_size({'width':w,'height':h})
            viewport(visible,1)
            assert css_height()==f'{visible}px', (w,h,css_height())
            entry.scroll_into_view_if_needed()
            box=entry.bounding_box()
            assert box and box['y']>=-1 and box['y']+box['height']<=visible+1,(w,h,box)
            expect(entry).to_have_value('P=(1,2,3)')
            expect(entry).to_be_focused()
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
            viewport(visible,1.5)
            assert css_height()=='', 'pinch zoom incorrectly treated as keyboard'
            viewport(h,1)
            assert css_height()=='', 'restored viewport remains constrained'
        # A layout viewport resize alone must clear a stale keyboard constraint.
        viewport(300,1)
        assert css_height()=='300px'
        page.evaluate("Object.defineProperty(window.visualViewport,'height',{configurable:true,get:()=>innerHeight});window.dispatchEvent(new Event('resize'))")
        assert css_height()==''
        viewport(300,1)
        entry.evaluate('(e)=>e.blur()')
        page.wait_for_function("!document.documentElement.style.getPropertyValue('--mi-visible-height')")
        entry.focus(); entry.press('Enter')
        scene=json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']
        assert len(scene['geometry'])==1 and scene['geometry'][0]['xyz']==[1,2,3],scene
        assert not errors,errors
        print('PASS: simulated mobile visual viewport, pinch exclusion, focus cleanup and spatial input')
    finally:
        browser.close()
