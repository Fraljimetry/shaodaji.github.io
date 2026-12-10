"""Current application: spatial programmable editing and history."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        def objects(): return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry']
        def row(id): return page.locator(f'[data-spatial-id="{id}"]')
        def field(label): return page.locator(f'#properties [data-property-label="{label}"] input')
        algebra=page.locator('#unified-algebra-input')
        for definition in ['A=(0,0,0)','B=(2,0,0)','C=(0,4,0)','M=Midpoint(A,B)']:
            algebra.fill(definition);algebra.press('Enter')
        row('g4').click()
        assert field('Expression').input_value()=='Midpoint(A, B)'
        field('Expression').fill('Midpoint(A,C)');field('Expression').press('Enter')
        assert objects()[3]['refs']==['g1','g3'],objects()
        page.locator('#undo').click();assert objects()[3]['refs']==['g1','g2']
        page.locator('#redo').click();assert objects()[3]['refs']==['g1','g3']
        row('g1').click();field('Name').fill('Point A');field('Name').press('Tab')
        row('g4').click();assert field('Expression').input_value()=='Midpoint(g1, C)'
        before=objects();field('Expression').fill('Midpoint(g4,C)');field('Expression').press('Enter');assert objects()==before
        assert not errors,errors
        print('PASS: Round692: creation, expression edit, undo/redo, descriptive rename and atomic cycle rejection verified')
    finally: browser.close()
