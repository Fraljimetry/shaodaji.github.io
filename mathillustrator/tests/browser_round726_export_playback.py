"""Export must freeze an animated spatial scene at the dialog boundary."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        for expr in ['t=Slider(0,10,0.1,1)','P=(t,2,3)']:
            field=page.locator('#unified-algebra-input'); field.fill(expr); field.press('Enter')
        state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        value=lambda:state()['algebra']['sliders'][0]['value']
        row=page.locator('#objects-3d [data-slider="t"]')
        row.get_by_role('button',name='Play slider t').click()
        page.wait_for_function('JSON.parse(window.__round36Snapshot()).algebra.sliders[0].value!==1')
        page.locator('#export-open').click()
        frozen=value()
        page.wait_for_timeout(450)
        assert value()==frozen, 'slider continued moving inside export dialog'
        expect(row.get_by_role('button',name='Play slider t')).to_be_visible()
        with page.expect_download() as pending:
            page.locator('#export-options button',has_text='PNG').click()
        assert pending.value.suggested_filename.endswith('.png')
        assert value()==frozen
        page.locator('#undo').click(); assert value()==1
        page.locator('#redo').click(); assert value()==frozen
        assert not errors,errors
        print('PASS: Round726: frozen spatial slider, PNG download and atomic playback undo/redo verified')
    finally:browser.close()
