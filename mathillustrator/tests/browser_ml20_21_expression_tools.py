"""Shared construction and algebra caret controls, emulated touch."""
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':390,'height':844},has_touch=True)
        page.set_default_timeout(8000)
        page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
        page.locator('#left-collapse').tap()
        page.locator('#plot-mode').select_option('parametric')
        for id_,group in [('command','#command-form'),('command-y','#command-form'),('unified-algebra-input','#object-entry-tools')]:
            field=page.locator('#'+id_)
            formula='sin(t)*cos(t)+sin(t)*cos(t)'
            field.fill(formula)
            field.evaluate('e=>e.setSelectionRange(2,2)')
            toolbar=page.locator(group+' + .expression-caret-controls')
            expect(toolbar).to_be_visible()
            assert toolbar.evaluate("e=>getComputedStyle(e).display")=='grid'
            toolbar.get_by_role('button',name='Move caret to end',exact=True).tap()
            expect(field).to_be_focused()
            assert field.evaluate('e=>e.selectionStart')==len(formula)
            expect(field).to_have_value(formula)
            toolbar.get_by_role('button',name='Move caret to start',exact=True).tap()
            assert field.evaluate('e=>e.selectionStart')==0
            expect(field).to_have_value(formula)
            toolbar.get_by_role('button',name='Show or hide full expression',exact=True).tap()
            expect(toolbar.locator('.expression-full-preview')).to_have_text(formula)
            expect(field).to_be_focused()
            if toolbar.get_by_role('button',name='Show or hide mathematical symbols',exact=True).get_attribute('aria-expanded')=='false':
                toolbar.get_by_role('button',name='Show or hide mathematical symbols',exact=True).tap()
            field.evaluate('e=>e.setSelectionRange(0,3)')
            toolbar.get_by_role('button',name='(',exact=True).tap()
            expect(field).to_have_value('('+formula[3:])
            expect(toolbar.locator('.expression-full-preview')).to_have_text('('+formula[3:])
            toolbar.get_by_role('button',name='Move caret to end',exact=True).tap()
            toolbar.get_by_role('button',name=')',exact=True).tap()
            expect(field).to_have_value('('+formula[3:]+')')
            expect(field).to_be_focused()
            field.blur()
            expect(toolbar).to_be_hidden()
            print('PASS',id_,flush=True)
        page.close()
    finally: browser.close()
