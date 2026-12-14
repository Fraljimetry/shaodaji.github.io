"""Touch selection with a simulated keyboard-reduced visual viewport."""
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        for width,height,visible in [(390,844,360),(320,640,300),(844,390,240)]:
            page=browser.new_page(viewport={'width':width,'height':height},has_touch=True)
            page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
            page.locator('#left-collapse').tap()
            entry=page.locator('#unified-algebra-input')
            entry.tap();entry.fill('sqr')
            page.evaluate('''h=>{const v=visualViewport;Object.defineProperty(v,'height',{configurable:true,get:()=>h});v.dispatchEvent(new Event('resize'));}''',visible)
            entry.scroll_into_view_if_needed()
            popup=page.locator('#unified-algebra-input-suggestions')
            box=popup.bounding_box()
            assert box and box['y']>=0 and box['y']+box['height']<=visible+1,(width,box)
            popup.get_by_text('sqrt(…)').tap()
            expect(entry).to_have_value('sqrt()');expect(entry).to_be_focused()
            assert entry.evaluate('e=>e.selectionStart')==5
            expect(popup).to_be_hidden()
            page.close()
            print(f'PASS: {width}x{height}, visible {visible}, touch completion and caret')
    finally: browser.close()
