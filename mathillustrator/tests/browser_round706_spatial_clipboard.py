"""Actual keyboard clipboard, cross-project binding and undefined save/reopen."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_chromium
with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        def state():return json.loads(page.evaluate('window.__round36Snapshot()'))
        def enter(s):
            a=page.locator('#unified-algebra-input');a.fill(s);a.press('Enter')
        def key(k):
            page.evaluate('document.activeElement.blur()');page.keyboard.press('Control+'+k)
        def scene():return state()['scene3d']['geometry']
        page.locator('#scene3d-enable').check()
        for s in ['t=Slider(-2,2,1,1)','P=(1/t,0,0)','O=(0,0,0)','L=Segment(O,P)']:enter(s)
        page.locator('[data-spatial-id="g3"]').click();key('c');key('v')
        assert len(scene())==6,scene()
        page.locator('#undo').click();assert len(scene())==3
        page.locator('#redo').click();assert len(scene())==6
        page.locator('#new').click();page.locator('#scene3d-enable').check()
        before=state();key('v');assert state()==before
        enter('t=Slider(-2,2,1,0)');key('v');assert len(scene())==3
        expect(page.locator('#toast')).to_contain_text('Pasted using destination sliders: t')
        assert scene()[1]['xyzExpr']==['1/t','0','0'],scene()
        expect(page.locator('[data-geometry3d-linear]')).to_have_count(0)
        with page.expect_download() as pending:page.locator('#save').click()
        saved=pending.value.path().read_bytes();before=state()
        page.locator('#new').click()
        page.locator('#open-file').set_input_files({'name':'undefined.json','mimeType':'application/json','buffer':saved})
        page.wait_for_function('JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length===3')
        assert state()['scene3d']==before['scene3d']
        assert state()['algebra']==before['algebra']
        page.locator('#objects-3d [data-slider="t"] .algebra-entry-label').click()
        value=page.locator('#properties [data-property-label="Value"] input');value.fill('2');value.press('Tab')
        expect(page.locator('[data-geometry3d-linear]')).to_have_count(1)
        assert not errors,errors
        print('PASS: R706 Chromium: keyboard clipboard, missing binding rejection, destination binding, undefined save/reopen and recovery verified')
    finally:browser.close()
