"""Independent label editing and shared, dimension-aware plotting settings."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(8000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True),wait_until='load')
        snap=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        assert page.locator('#show-labels').is_visible()
        show=page.locator('.settings-subsection[data-settings-group="show"]')
        assert show.evaluate("e=>getComputedStyle(e).gridTemplateColumns.split(' ').length")==3
        entry=page.locator('#unified-algebra-input')
        entry.fill('A=(1,2)');entry.press('Enter')
        page.locator('#drawing .point-display-label').wait_for(state='attached')
        page.locator('#objects .object').first.click()
        label=page.locator('#properties .short-label-field input')
        assert label.input_value()=='A'
        label.fill('');label.press('Tab')
        page.wait_for_function("!document.querySelector('#drawing .point-display-label')")
        label.fill('B');label.press('Tab')
        page.locator('#drawing .point-display-label[aria-label="B"]').wait_for(state='attached')
        assert page.locator('#properties .props-actions button').all_text_contents()==['Send backward','Bring forward']
        page.locator('#plot-quality').select_option('fast')
        assert snap()['settings']['plotQuality']=='fast'
        assert snap()['settings']['implicitGrid']==18
        page.locator('#plot-budget').select_option('250000')
        assert page.locator('#plot-quality').input_value()=='custom'
        page.locator('#scene3d-enable').check()
        assert page.locator('#show-labels').is_visible()
        assert show.evaluate("e=>getComputedStyle(e).gridTemplateColumns.split(' ').length")==4
        page.locator('#scene3d-quality').select_option('detailed')
        assert snap()['scene3d']['options']['detail']==48
        page.locator('#scene3d-detail').fill('35');page.locator('#scene3d-detail').press('Tab')
        assert page.locator('#scene3d-quality').input_value()=='custom'
        entry=page.locator('#unified-algebra-input')
        entry.fill('A=(1,2,3)');entry.press('Enter')
        page.locator('[data-geometry3d-label]').first.wait_for(state='attached')
        old=snap()['settings']['width']
        field=page.locator('#default-width')
        field.fill('invalid');field.dispatch_event('change')
        assert snap()['settings']['width']==old
        assert float(field.input_value())==old
        field.fill(str(old));field.dispatch_event('change')
        assert snap()['settings']['width']==old
        page.locator('#scene3d-enable').uncheck()
        assert page.locator('#show-labels').is_visible()
        assert page.locator('#plot-quality').input_value()=='custom'
        assert snap()['settings']['plotBudget']==250000
        assert snap()['scene3d']['options']['detail']==35
        page.locator('#drawing .point-display-label[aria-label="B"]').wait_for(state='attached')
        assert not errors,errors
        print('Individual labels, layer actions, symmetric Show and independent plot presets verified')
        print('PASS', flush=True)
    finally:browser.close()
