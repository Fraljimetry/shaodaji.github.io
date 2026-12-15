"""Actual modal layout + touch interaction; simulated visual viewport, not native IME."""
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':390,'height':844},has_touch=True)
        page.set_default_timeout(8000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
        def tap(el):
            el.scroll_into_view_if_needed()
            assert el.evaluate('''e=>{const r=e.getBoundingClientRect(),v=visualViewport;return r.width>=43.9&&r.height>=43.9&&r.top>=v.offsetTop-1&&r.bottom<=v.offsetTop+v.height+1&&e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}'''), ('inaccessible',el.get_attribute('aria-label'),el.bounding_box())
            el.tap()
        for lang in ('en','zh'):
            page.locator('#ui-language').select_option(lang)
            for w,h,vh,top in [(320,640,245,40),(390,844,330,55),(844,390,180,45)]:
                page.set_viewport_size({'width':w,'height':h})
                if not page.locator('body').evaluate("e=>e.classList.contains('mobile-left-open')"):
                    page.locator('#left-collapse').tap()
                field=page.locator('#unified-algebra-input')
                formula='sin(x)*cos(y)+sin(y)*cos(z)+sin(z)*cos(x)'
                field.fill(formula)
                field.evaluate('e=>e.setSelectionRange(4,5)')
                page.locator('#object-entry-tools + .expression-caret-controls .expression-edit-open').tap()
                dialog=page.locator('.expression-edit-dialog')
                editor=dialog.locator('textarea')
                page.evaluate('''([h,o])=>{const v=visualViewport;Object.defineProperty(v,'height',{configurable:true,get:()=>h});Object.defineProperty(v,'offsetTop',{configurable:true,get:()=>o});v.dispatchEvent(new Event('resize'));v.dispatchEvent(new Event('scroll'));}''',[vh,top])
                box=dialog.bounding_box()
                assert box['y']>=top and box['y']+box['height']<=top+vh+1,(lang,w,box)
                assert dialog.evaluate('e=>e.scrollWidth<=e.clientWidth+1'), 'horizontal overflow'
                tools=dialog.locator('.expression-edit-tools button')
                actions=dialog.locator('.expression-edit-actions button')
                for target in [editor,*[tools.nth(i) for i in range(5)],actions.first,actions.last]:
                    assert target.evaluate('''e=>{const r=e.getBoundingClientRect();return r.height>=43.9&&r.width>=43.9&&e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}'''),(lang,w,target.bounding_box())
                tap(tools.nth(3));expect(editor).to_be_focused()
                assert editor.evaluate('e=>e.selectionStart')==len(formula)
                tap(tools.nth(4))
                tap(tools.nth(6));expect(editor).to_have_value(formula+')')
                tap(actions.first);expect(field).to_have_value(formula)
                assert field.evaluate('e=>[e.selectionStart,e.selectionEnd]')==[4,5]
                page.evaluate('''()=>{delete visualViewport.height;delete visualViewport.offsetTop;visualViewport.dispatchEvent(new Event('resize'))}''')
                field.blur()
                print('PASS',lang,w,h,vh,top,flush=True)
        assert not errors,errors
    finally:browser.close()
