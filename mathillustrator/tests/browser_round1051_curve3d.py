"""Spatial parametric curve creation and property editing in Chromium."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        page.locator('#plot-mode').select_option('parametricCurve3d')
        for selector,value in [('#command','cos(t)'),('#command-y','sin(t)'),('#command-z','t/3-pi')]:
            page.locator(selector).fill(value)
        page.locator('#command-z').press('Enter')
        def plots(): return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['plots']
        assert len(plots())==1, plots()
        original=plots()[0]
        assert original['kind']=='parametricCurve3d'
        def select(): page.locator(f'[data-plot3d="{original["id"]}"]').click()
        def field(label): return page.locator(f'#properties [data-property-label="{label}"] input')
        select()
        assert field('x(t)').input_value()=='cos(t)'
        assert field('y(t)').input_value()=='sin(t)'
        assert field('z(t)').input_value()=='t/3-pi'
        field('z(t)').fill('t/4-pi');field('z(t)').press('Enter')
        assert plots()[0]['c']=='t/4-pi'
        field('z(t)').fill('u');field('z(t)').press('Enter')
        assert plots()[0]['c']=='t/4-pi'
        field('t max').fill('4*pi');field('t max').press('Enter')
        assert abs(plots()[0]['tMax']-4*3.141592653589793)<1e-10
        page.locator('#undo').click();assert plots()[0]['tMax']==original['tMax']
        page.locator('#redo').click();assert abs(plots()[0]['tMax']-4*3.141592653589793)<1e-10
        assert not errors,errors
        print('Spatial curve browser creation, property editing, rollback and history completed')
    finally: browser.close()
