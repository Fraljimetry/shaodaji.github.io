"""Actual browser coverage for a slider-dependent spatial plot and label picking."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(8000)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        page.locator('#scene3d-enable').check()
        a=page.locator('#unified-algebra-input');a.fill('k=Slider(1,3,1,2)');a.press('Enter')
        page.locator('#plot-mode').select_option('parametricCurve3d')
        for selector,value in [('#command','k*cos(t)'),('#command-y','k*sin(t)'),('#command-z','t/3-pi')]:page.locator(selector).fill(value)
        page.locator('#command-z').press('Enter')
        plot=state()['scene3d']['plots'][0];pid=plot['id']
        row=page.locator(f'[data-plot3d="{pid}"]');row.click()
        field=lambda label:page.locator(f'#properties [data-property-label="{label}"] input')
        field('Label').fill('CurveK');field('Label').press('Enter')
        label=page.locator(f'[data-geometry3d-label="plot:{pid}"]');expect(label).to_have_count(1)
        page.locator('#objects-3d [data-slider="k"] .algebra-entry-label').click()
        field('Value').fill('3');field('Value').press('Tab');assert state()['algebra']['sliders'][0]['value']==3
        field('Name').fill('m');field('Name').press('Tab');assert state()['scene3d']['plots'][0]['a']=='(m)*cos(t)',state()
        expect(label).to_have_count(1)
        page.locator('#show-labels').uncheck();expect(label).to_have_count(0)
        page.locator('#show-labels').check();expect(label).to_have_count(1)
        assert not errors,errors
        print('Spatial plot slider creation, editing, rename and mathematical label visibility verified')
    finally:browser.close()
