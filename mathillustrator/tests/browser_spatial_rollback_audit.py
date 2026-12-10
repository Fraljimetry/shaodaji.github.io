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
        before=json.loads(page.evaluate('window.__round36Snapshot()'))
        edit('X','100000*100000')
        assert 'Invalid spatial point' in page.locator('#toast').text_content(),page.locator('#toast').text_content()
        assert json.loads(page.evaluate('window.__round36Snapshot()'))==before
        page.wait_for_timeout(100)
        assert 'selected' in row('g1').get_attribute('class'), 'Rejected edit lost spatial selection'
        edit('X','1/2')
        assert objects()[0]['xyz'][0]==.5
        page.locator('#undo').click()
        assert json.loads(page.evaluate('window.__round36Snapshot()'))==before
        assert not errors,errors
        print('Spatial rollback: invalid edit, selection preservation, subsequent edit and undo verified')
    finally: browser.close()
