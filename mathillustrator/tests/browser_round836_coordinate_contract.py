"""Verify precision and formula editing in the shared spatial coordinate editor."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        entry=page.locator('#unified-algebra-input')
        for definition in ['t=Slider(0,2,1,1)','A=(1.123456789123,2,3)','B=(t,0,0)']:
            entry.fill(definition);entry.press('Enter')
        page.locator('[data-spatial-id="g1"]').click()
        coords=page.locator('#properties .point-coordinate-grid input')
        assert coords.nth(0).input_value()=='1.123457'
        coords.nth(0).focus()
        assert coords.nth(0).input_value()=='1.123456789123'
        coords.nth(0).press('Tab')
        assert coords.nth(0).input_value()=='1.123457'
        page.locator('[data-spatial-id="g2"]').click()
        assert coords.nth(0).input_value()=='t'
        coords.nth(0).fill('2*t')
        assert page.locator('#properties .construction-expression-editor').input_value()=='(2*t, 0, 0)'
        assert '2*t' not in page.evaluate('window.__round36Snapshot()')
        coords.nth(0).press('Tab')
        assert '2*t' in page.locator('#properties .construction-expression-editor').input_value()
        coords.nth(0).fill('missing');coords.nth(0).press('Tab')
        assert coords.nth(0).input_value()=='2*t'
        assert page.locator('#properties .construction-expression-editor').input_value()=='(2*t, 0, 0)'
        # Undefined geometry must not disable the formula used to repair it.
        entry.fill('C=(1/(t-1),0,0)');entry.press('Enter')
        page.locator('[data-spatial-id="g3"]').click()
        assert coords.nth(0).is_enabled()
        assert coords.nth(0).input_value()=='1/(t-1)'
        coords.nth(0).fill('t+2');coords.nth(0).press('Tab')
        assert coords.nth(0).input_value()=='t+2'
        assert page.locator('[data-geometry3d-point="g3"]').count()==1
        assert not errors,errors
        print('Spatial coordinate precision, formula commit and invalid rollback verified: PASS')
    finally:browser.close()
