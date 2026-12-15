"""Actual app touch toolbar layout: compact by default, direct editor entry."""
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':390,'height':844},has_touch=True)
        page.set_default_timeout(8000)
        page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
        for lang in ('en','zh'):
            page.locator('#ui-language').select_option(lang)
            for w,h in [(320,640),(390,844),(844,390)]:
                page.set_viewport_size({'width':w,'height':h})
                if not page.locator('body').evaluate("e=>e.classList.contains('mobile-left-open')"):
                    page.locator('#left-collapse').tap()
                field=page.locator('#unified-algebra-input')
                formula='sin(x)*cos(y)+sin(y)*cos(z)+sin(z)*cos(x)'
                field.fill(formula)
                bar=page.locator('#object-entry-tools + .expression-caret-controls')
                expect(bar).to_be_visible()
                result=bar.evaluate('''e=>{const r=e.getBoundingClientRect(),buttons=[...e.querySelectorAll('button')].filter(b=>b.getClientRects().length).map(b=>{const t=b.getBoundingClientRect();return {x:t.x,y:t.y,w:t.width,h:t.height,contained:t.left>=r.left-1&&t.right<=r.right+1}});return {h:r.height,buttons,overflow:e.scrollWidth>e.clientWidth+1}}''')
                assert len(result['buttons'])==7 and result['h']<=105 and not result['overflow'],(lang,w,h,result)
                assert all(b['w']>=43.9 and b['h']>=43.9 and b['contained'] for b in result['buttons']),result
                bar.locator('.expression-edit-open').tap()
                dialog=page.locator('.expression-edit-dialog')
                expect(dialog).to_be_visible()
                expect(dialog.locator('textarea')).to_have_value(formula)
                dialog.locator('.expression-edit-actions button').first.click()
                expect(field).to_have_value(formula)
                expect(field).to_be_focused()
                field.blur()
                expect(bar).to_be_hidden()
                print('PASS',lang,w,h,'toolbar height',result['h'],flush=True)
    finally:browser.close()
