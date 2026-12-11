"""Coordinate-mode property editing, cancellation and history in Chromium."""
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
        def plots(): return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['plots']
        for kind,param in [('parametricCurve3d','t'),('parametric3d','u, v')]:
            page.locator('#plot-mode').select_option(kind)
            for selector,value in [('#command','2'),('#command-y','t' if kind=='parametricCurve3d' else 'u'),('#command-z','pi/3')]:
                page.locator(selector).fill(value)
            page.locator('#command-z').press('Enter')
            p=plots()[-1]; assert p['kind']==kind
            def select(): page.locator(f'[data-plot3d="{p["id"]}"]').click()
            select()
            def mode(): return page.locator('#properties [data-property-label="Coordinate system"] select')
            page.once('dialog',lambda d:d.dismiss());mode().select_option('cylindrical');assert mode().input_value()=='cartesian'
            page.once('dialog',lambda d:d.accept());mode().select_option('cylindrical');assert plots()[-1]['coordinateSystem']=='cylindrical'
            assert page.locator(f'#properties [data-property-label="r({param})"] input').input_value()=='2'
            page.once('dialog',lambda d:d.accept());mode().select_option('spherical');assert plots()[-1]['coordinateSystem']=='spherical'
            assert page.locator(f'#properties [data-property-label="φ({param})"] input').input_value()=='pi/3'
            page.locator('#undo').click();assert plots()[-1]['coordinateSystem']=='cylindrical'
            page.locator('#redo').click();assert plots()[-1]['coordinateSystem']=='spherical'
        assert not errors,errors
        print('Both spatial parametric kinds: cancel, switch, labels, undo and redo verified')
    finally: browser.close()
