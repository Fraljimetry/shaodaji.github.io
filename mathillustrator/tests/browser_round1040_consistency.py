"""Shared slider namespace, intentionally different placement, and toolbar contracts."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(5000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True),wait_until='load')
        def snapshot(): return json.loads(page.evaluate('window.__round36Snapshot()'))
        def sliders(): return [s['name'] for s in snapshot()['algebra']['sliders']]
        def cmd(page,source):
            page.locator("#unified-algebra-input").fill(source)
            page.locator("#unified-algebra-input").press("Enter")
        def groups(selector):
            return page.locator(selector).evaluate_all("es=>es.map(e=>e.querySelectorAll('.tool').length)")
        assert groups('#construction-tools > .geometry-subgroup')==[3,9,8,6,6,2,3,5]
        assert groups('#geometry3d-palette > .geometry-subgroup')==[3,8,3,2,6,8,3,6,6]
        assert page.locator('#auto-pan').is_checked()
        page.locator('#scene3d-enable').check()
        assert not page.locator('#auto-pan').is_checked()
        cmd(page,'a1=(1,2,3)')
        assert any(o['name']=='a1' for o in snapshot()['scene3d']['geometry'])
        page.locator('#scene3d-enable').uncheck()
        assert page.locator('#auto-pan').is_checked()
        page.locator('[data-tool-choice=slider]').click()
        page.locator('#drawing').click(position={'x':200,'y':200})
        assert sliders()==['a2'],sliders()
        cmd(page,'a3=(2,3)')
        assert any(o['name']=='a3' for o in snapshot()['objects'])
        page.locator('#scene3d-enable').check()
        page.locator('#spatial-add-slider').click()
        assert sliders()==['a2','a4'],sliders()
        assert not errors,errors
        print('Geometry groups, independent navigation defaults and cross-dimensional slider naming verified')
    finally:
        browser.close()
