"""Actual application: typed spatial constructors, branch editing and history."""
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
        for definition in ['O=(0,0,0)','A=(1,0,0)','B=(-2,0,0)','C=(2,0,0)','S=Sphere(O,A)','L=Line(B,C)','X=Intersect(S,L,branch=0)','M=Midpoint(O,X)']:
            algebra.fill(definition);algebra.press('Enter')
        assert len(objects())==8,objects()
        assert objects()[6]['refs']==['g6','g5']
        row('g7').click()
        assert field('Expression').input_value()=='Intersect(L, S, branch=0)'
        field('Expression').fill('Intersect(L,S,branch=1)');field('Expression').press('Enter')
        assert objects()[6]['branch']==1 and objects()[7]['refs']==['g1','g7']
        page.locator('#undo').click();assert objects()[6]['branch']==0
        page.locator('#redo').click();assert objects()[6]['branch']==1
        row('g7').click();before=objects();field('Expression').fill('Intersect(L,S,branch=2)');field('Expression').press('Enter');assert objects()==before
        algebra.fill('Intersect(L,S)');algebra.press('Enter');assert objects()==before
        assert not errors,errors
        print('PASS: Round694: typed creation, canonical references, branch edit, dependent identity, undo/redo and atomic invalid input verified')
    finally: browser.close()
