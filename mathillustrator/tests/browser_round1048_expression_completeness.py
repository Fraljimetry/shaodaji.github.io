"""Spatial solid and constraint expressions through actual Properties editing."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
        page.locator('#scene3d-enable').check()
        algebra = page.locator('#unified-algebra-input')
        def objects():
            return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry']
        def select(name):
            obj = next(o for o in objects() if o['name'] == name)
            page.locator(f'[data-spatial-id="{obj["id"]}"]').click()
            return page.locator('#properties [data-property-label="Expression"] input')
        for definition in ['A=(0,0,0)','B=(2,0,0)','C=(0,2,0)','D=(0,0,2)','E=(0,0,1)','L=Line(A,B)','T=Tetrahedron(A,B,C,D)','P=PerpendicularPlane(E,L)','Q=BisectorPlane(A,B)','U=PointOnObject(L,0.5)','V=Midpoint(U,C)','K=Section(T,Q)']:
            algebra.fill(definition)
            algebra.press('Enter')
        assert len(objects()) == 12, objects()
        for name in ['T','P','Q','U','K']:
            field = select(name)
            value = field.input_value()
            before = objects()
            field.fill(value)
            field.press('Enter')
            assert objects() == before, name
        field = select('U')
        field.fill('PointOnObject(L,0.75)')
        field.press('Enter')
        changed = objects()
        page.locator('#undo').click()
        assert select('U').input_value() == 'PointOnObject(L, 0.5)'
        page.locator('#redo').click()
        assert objects() == changed
        field = select('T')
        field.fill('Tetrahedron(A,B,C,L)')
        field.press('Enter')
        assert objects() == changed
        assert not errors, errors
        print('Spatial expression browser workflow completed')
    finally:
        browser.close()
