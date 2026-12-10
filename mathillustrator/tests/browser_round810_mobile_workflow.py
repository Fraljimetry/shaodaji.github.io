"""Mobile viewport workflow: touch controls, keyboard clipboard, save/reopen and slider recovery."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':390,'height':844},has_touch=True,accept_downloads=True)
        page.set_default_timeout(5000)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        def state():return json.loads(page.evaluate('window.__round36Snapshot()'))
        def enter(s):
            a=page.locator('#unified-algebra-input');a.fill(s);a.press('Enter')
        def key(k):
            page.evaluate('document.activeElement.blur()');page.keyboard.press('Control+'+k)
        def scene():return state()['scene3d']['geometry']
        page.locator('#right-collapse').tap()
        page.locator('#scene3d-enable').check()
        page.locator('#right-collapse').tap()
        page.locator('#left-collapse').tap()
        for s in ['t=Slider(-2,2,1,1)','P=(1/t,0,0)','O=(0,0,0)','L=Segment(O,P)']:enter(s)
        page.locator('[data-spatial-id="g3"]').tap();key('c');key('v')
        assert len(scene())==6,scene()
        page.locator('#undo').tap();assert len(scene())==3
        page.locator('#redo').tap();assert len(scene())==6
        page.locator('#new').tap()
        page.locator('#right-collapse').tap();page.locator('#scene3d-enable').check();page.locator('#right-collapse').tap()
        if not page.locator('#unified-algebra-input').is_visible():page.locator('#left-collapse').tap()
        before=state();key('v');assert state()==before
        enter('t=Slider(-2,2,1,0)');key('v');assert len(scene())==3
        expect(page.locator('#toast')).to_contain_text('Pasted using destination sliders: t')
        assert scene()[1]['xyzExpr']==['1/t','0','0'],scene()
        expect(page.locator('[data-geometry3d-linear]')).to_have_count(0)
        with page.expect_download() as pending:page.locator('#save').tap()
        saved=pending.value.path().read_bytes();before=state()
        page.locator('#new').tap()
        page.locator('#open-file').set_input_files({'name':'undefined.json','mimeType':'application/json','buffer':saved})
        page.wait_for_function('JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length===3')
        assert state()['scene3d']==before['scene3d']
        assert state()['algebra']==before['algebra']
        if not page.locator("#unified-algebra-input").is_visible():page.locator("#left-collapse").tap()
        page.locator('#objects-3d [data-slider="t"] .algebra-entry-label').tap()
        value=page.locator('#properties [data-property-label="Value"] input');value.fill('2');value.press('Tab')
        expect(page.locator('[data-geometry3d-linear]')).to_have_count(1)
        row=page.locator('#objects-3d [data-slider="t"]')
        row.get_by_role('button',name='Play slider t').tap()
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).algebra.sliders[0].value!==2")
        row.get_by_role('button',name='Pause slider t').tap()
        stopped=state()
        for width,height in [(844,390),(320,640),(390,844)]:
            page.set_viewport_size({'width':width,'height':height})
            expect(page.locator('#unified-algebra-input')).to_be_visible()
            assert state()['algebra']==stopped['algebra']
            assert scene()==stopped['scene3d']['geometry']
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        assert not errors,errors
        print('PASS: R810 mobile viewport: touch controls, keyboard clipboard, destination binding, save/reopen, recovery, playback and orientation verified')
    finally:browser.close()
