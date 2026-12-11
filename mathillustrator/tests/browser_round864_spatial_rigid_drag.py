"""Actual spatial segment dragging, lock guards, inherited lock and undo."""
import json, math
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        def state():return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry']
        def point(id):
            b=page.locator(f'[data-geometry3d-point="{id}"]').bounding_box()
            return b['x']+b['width']/2,b['y']+b['height']/2
        def center():return tuple((u+v)/2 for u,v in zip(point('g1'),point('g2')))
        def drag(p):
            page.mouse.move(*p);page.mouse.down();page.mouse.move(p[0]+40,p[1]+24,steps=6);page.mouse.up()
        def settled():page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
        b=page.locator('#drawing').bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
        page.locator('#geometry3d-tool').select_option('segment',force=True)
        page.mouse.click(x-80,y);page.mouse.click(x+80,y)
        page.locator('[data-geometry3d-point="g1"]').wait_for(state='attached');settled()
        page.locator('#geometry3d-tool').select_option('select',force=True)
        before=state();drag(center());settled();after=state()
        assert after[0]['xyz']!=before[0]['xyz'],(before,after)
        for i in range(3):assert math.isclose(after[1]['xyz'][i]-after[0]['xyz'][i],before[1]['xyz'][i]-before[0]['xyz'][i],abs_tol=1e-10)
        page.locator('#undo').click();settled();assert state()==before
        page.locator('#redo').click();settled();assert state()==after
        def menu(row):
            row.locator('.object-menu-toggle').click()
            return page.locator('#object-action-menu')
        row=page.locator('[data-spatial-id="g3"]');menu(row).locator('[data-action=lock]').click();settled()
        locked=state();drag(center());settled();assert state()==locked
        assert menu(row).locator('[data-action=delete]').is_disabled()
        page.keyboard.press('Escape')
        assert row.locator('.object-menu-toggle').evaluate('(e)=>e===document.activeElement')
        assert page.locator('#properties .construction-expression-editor').get_attribute('readonly') is not None
        assert page.locator('#properties input:not([readonly]):not([disabled]),#properties select:not([disabled]),#properties button:not([disabled])').count()==0
        menu(row).locator('[data-action=lock]').click();settled()
        menu(page.locator('[data-spatial-id="g1"]')).locator('[data-action=lock]').click();settled()
        locked=state();drag(center());settled();assert state()==locked
        drag(point('g1'));settled();assert state()==locked
        assert row.get_attribute('data-locked')=='true'
        assert not errors,errors
        print('PASS: Spatial segment rigid drag, undo/redo, direct and inherited lock: verified')
    finally:browser.close()
