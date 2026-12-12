"""Search spatial geometry by user-facing types in either language."""
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_content(inline_html(expose_state=True),wait_until='load')
        entry=page.locator('#unified-algebra-input')
        for expression in ['A=(0,0)','t=Slider(0,10,1,2)']:
            entry.fill(expression);entry.press('Enter')
        expect(page.locator('#object-count')).to_have_text('2')
        page.locator('#object-input-toggle').click()
        search=page.locator('#object-search')
        search.fill('点');expect(page.locator('#objects [data-id]')).to_have_count(1)
        search.fill('滑块');expect(page.locator('#objects [data-slider]')).to_have_count(1)
        expect(page.locator('#objects [data-id]')).to_have_count(0)
        page.locator('#object-input-toggle').click()
        page.locator('#scene3d-enable').check()
        entry=page.locator('#unified-algebra-input')
        for expression in ['A=(0,0,0)','B=(1,2,3)','s=Segment(A,B)']:
            entry.fill(expression);entry.press('Enter')
        root=page.locator('#objects-3d')
        expect(root.locator('[data-spatial-id]')).to_have_count(3)
        page.locator('#object-input-toggle').click()
        search=page.locator('#object-search')
        search.fill('点');expect(root.locator('[data-spatial-id]')).to_have_count(2)
        search.fill('Point');expect(root.locator('[data-spatial-id]')).to_have_count(2)
        page.locator('#ui-language').select_option('zh')
        search.fill('点');expect(root.locator('[data-spatial-id]')).to_have_count(2)
        search.fill('Segment');expect(root.locator('[data-spatial-id]')).to_have_count(1)
        assert search.input_value() == 'Segment'
        search.evaluate("e=>e.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',isComposing:true,bubbles:true,cancelable:true}))")
        assert search.input_value() == 'Segment'
        search.evaluate("e=>e.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',keyCode:229,bubbles:true,cancelable:true}))")
        assert search.input_value() == 'Segment'
        search.press('Escape')
        assert search.input_value() == ''
        expect(root.locator('[data-spatial-id]')).to_have_count(3)
        print('Spatial search by translated type verified')
        print('PASS', flush=True)
    finally:browser.close()
