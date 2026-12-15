"""Expanded symbols must not add rows or cover the editor."""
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
            for w,h,vh,top in [(320,640,245,40),(390,844,330,55),(844,390,180,45)]:
                page.set_viewport_size({'width':w,'height':h})
                if not page.locator('body').evaluate("e=>e.classList.contains('mobile-left-open')"):
                    page.locator('#left-collapse').tap()
                field=page.locator('#unified-algebra-input');field.fill('x')
                bar=page.locator('#object-entry-tools + .expression-caret-controls')
                height=bar.bounding_box()['height']
                bar.locator('.expression-symbol-toggle').tap()
                for glyphs in [('(',')','+'),('-','*','/'),('^',)]:
                    assert bar.bounding_box()['height']==height
                    assert bar.locator('.expression-symbol:visible').all_text_contents()==list(glyphs)
                    bar.locator('.expression-symbol-page').tap()
                bar.locator('.expression-symbol-toggle').tap()
                bar.locator('.expression-edit-open').tap()
                dialog=page.locator('.expression-edit-dialog');editor=dialog.locator('textarea')
                page.evaluate("""([h,o])=>{Object.defineProperty(visualViewport,'height',{configurable:true,get:()=>h});Object.defineProperty(visualViewport,'offsetTop',{configurable:true,get:()=>o});visualViewport.dispatchEvent(new Event('resize'))}""",[vh,top])
                tools=dialog.locator('.expression-edit-tools');height=tools.bounding_box()['height']
                tools.locator('.expression-modal-toggle').tap()
                for glyphs in [('(',')','+'),('-','*','/'),('^',)]:
                    assert tools.bounding_box()['height']==height
                    assert tools.locator('.expression-symbol:visible').all_text_contents()==list(glyphs)
                    for el in [*tools.locator('button:visible').all(),*dialog.locator('.expression-edit-actions button').all(),editor]:
                        assert el.evaluate("""e=>{const r=e.getBoundingClientRect(),v=visualViewport;return r.width>=43.9&&r.height>=43.9&&r.top>=v.offsetTop-1&&r.bottom<=v.offsetTop+v.height+1&&e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}"""),(lang,w,el.bounding_box())
                    tools.locator('.expression-symbol:visible').last.tap()
                    tools.locator('.expression-symbol-page').tap()
                expect(editor).to_have_value('x+/^')
                dialog.locator('.expression-edit-actions button').first.tap();expect(field).to_have_value('x')
                page.evaluate("()=>{delete visualViewport.height;delete visualViewport.offsetTop;visualViewport.dispatchEvent(new Event('resize'))}")
                field.blur();print('PASS',lang,w,h,vh,flush=True)
    finally:browser.close()
