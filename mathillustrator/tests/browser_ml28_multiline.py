"""Mobile Properties formula navigation; emulated touch, not native iOS."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},has_touch=False)
        page.set_default_timeout(8000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
        page.locator('#scene3d-enable').check()
        page.locator('#plot-mode').select_option('implicit3d')
        formula='sin(x)*cos(y)+sin(y)*cos(z)+sin(z)*cos(x)'
        page.locator('#command').fill(formula)
        page.locator('#command').press('Enter')
        state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        obj=state()['scene3d']['plots'][-1]
        page.locator(f'#objects-3d [data-plot3d="{obj["id"]}"] .object-label').click()
        page.set_viewport_size({'width':390,'height':844})
        page.locator('#left-collapse').click()
        field=page.locator('#properties [data-property-label="F(x, y, z)"] input')
        cdp=page.context.new_cdp_session(page)
        cdp.send("Emulation.setTouchEmulationEnabled",{"enabled":True})
        def tap(locator):
            locator.scroll_into_view_if_needed()
            box=locator.bounding_box()
            point={"x":box["x"]+box["width"]/2,"y":box["y"]+box["height"]/2}
            assert locator.evaluate("e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}"), "tap target obscured"
            cdp.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[point]})
            cdp.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]})
        field.click()
        expect(page.locator("#toast")).not_to_have_class("toast visible",timeout=12000)
        controls=page.locator('#properties [data-property-label="F(x, y, z)"] + .expression-caret-controls')
        expect(controls).to_be_visible()
        field.evaluate('e=>e.setSelectionRange(e.value.length-2,e.value.length-2)')
        for name,position in [('Move caret to end',len(formula)),('Move caret left',len(formula)-1),('Move caret right',len(formula)),('Move caret to start',0),('Move caret to end',len(formula))]:
            tap(controls.get_by_role('button',name=name,exact=True))
            page.wait_for_function('(pos)=>document.activeElement.selectionStart===pos',arg=position)
            expect(field).to_be_focused()
            assert field.evaluate('e=>e.selectionStart')==position
            expect(field).to_have_value(formula)
        tap(controls.get_by_role('button',name='Move caret to start',exact=True))
        tap(controls.get_by_role('button',name='Show or hide mathematical symbols',exact=True))
        tap(controls.get_by_role('button',name='(',exact=True))
        tap(controls.get_by_role('button',name='Move caret to end',exact=True))
        tap(controls.get_by_role('button',name=')',exact=True))
        expect(field).to_have_value('('+formula+')')
        assert state()['scene3d']['plots'][-1]['a']==formula
        field.blur()
        assert state()['scene3d']['plots'][-1]['a']=='('+formula+')'
        # Reopen the field and edit the wrapped draft without committing on focus transfer.
        field.click()
        controls.get_by_role('button',name='Edit full expression',exact=True).click()
        dialog=page.locator('.expression-edit-dialog')
        expect(dialog).to_be_visible()
        editor=dialog.locator('textarea')
        expect(editor).to_be_focused()
        editor.fill(formula+'+1')
        assert state()['scene3d']['plots'][-1]['a']=='('+formula+')'
        dialog.get_by_role('button',name='Cancel',exact=True).click()
        expect(field).to_have_value('('+formula+')')
        expect(field).to_be_focused()
        controls.get_by_role('button',name='Edit full expression',exact=True).click()
        editor.fill(formula+'+\n1')
        dialog.get_by_role('button',name='Apply expression',exact=True).click()
        expect(field).to_have_value(formula+'+ 1')
        assert state()['scene3d']['plots'][-1]['a']=='('+formula+')'
        field.blur()
        assert state()['scene3d']['plots'][-1]['a']==formula+'+ 1'
        assert not errors,errors
        print('PASS: touch navigation, hidden delimiter, append and commit',flush=True)
    finally:browser.close()
