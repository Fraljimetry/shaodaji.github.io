"""Spatial editing, names, hidden dependencies and safe deletion."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        def objects(): return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d'].get('geometry',[])
        def row(id): return page.locator(f'[data-spatial-id="{id}"]')
        def field(label): return page.locator(f'#properties [data-property-label="{label}"] input')
        def edit(label,value):
            field(label).fill(value);field(label).press('Tab')
        b=page.locator('#drawing').bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
        page.locator('#geometry3d-tool').select_option('midpoint', force=True)
        page.mouse.click(x,y);page.mouse.click(x+100,y+40)
        row('g3').wait_for();row('g1').click()
        edit('Name','Point A');edit('X','1/2');edit('Y','-1');edit('Z','2')
        assert objects()[0]['xyz']==[.5,-1,2],objects()
        assert objects()[0]['name']=='Point A'
        page.locator('[data-geometry3d-label="g1"]').wait_for(state='attached')
        def menu(id):
            row(id).locator('.object-menu-toggle').click()
            return page.locator('#object-action-menu')
        assert menu('g1').locator('[data-action=delete]').is_disabled()
        page.keyboard.press('Escape')
        row('g3').click();assert field('X').is_disabled()
        expected=(objects()[0]['xyz'][0]+objects()[1]['xyz'][0])/2
        assert float(field('X').input_value())==expected
        menu('g1').locator('[data-action=visibility]').click()
        page.locator('[data-geometry3d-point="g1"]').wait_for(state='detached')
        assert page.locator('[data-geometry3d-point="g3"]').count()==1
        assert objects()[0]['hidden'] is True
        menu('g3').locator('[data-action=delete]').click()
        assert len(objects())==2
        page.locator('#undo').click();row('g3').wait_for()
        assert len(objects())==3
        assert not errors,errors
        print('Round534 Chromium: exact XYZ, naming, labels, read-only midpoint, visibility, dependency protection, undo verified')
    finally: browser.close()
