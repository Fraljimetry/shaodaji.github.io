"""New construction defaults, exercised through the actual UI in both dimensions."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        for spatial in (False, True):
            page=browser.new_page(viewport={'width':1440,'height':900})
            errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
            if spatial:page.locator('#scene3d-enable').check()
            entry=page.locator('#unified-algebra-input')
            def enter(s):entry.fill(s);entry.press('Enter')
            def snapshot():return json.loads(page.evaluate('window.__round36Snapshot()'))
            enter('A=(0,0,0)' if spatial else 'A=(0,0)')
            enter('B=(2,0,0)' if spatial else 'B=(2,0)')
            enter('L=Segment(A,B)')
            enter('M=Midpoint(A,B)')
            enter('D=Distance(A,B)')
            doc=snapshot()
            objects=doc['scene3d']['geometry'] if spatial else doc['objects']
            byname={o['name']:o for o in objects}
            for name in ('A','B','M'):assert byname[name]['pointLabel'],byname[name]
            assert not byname['L'].get('displayLabel'),byname['L']
            assert byname['D']['displayLabel'],byname['D']
            line=byname['L']
            page.locator(f'[data-spatial-id="{line["id"]}"]' if spatial else f'#objects .object[data-id="{line["id"]}"]').click()
            field=page.locator('#properties [data-property-label="Label"] input, #properties [data-property-label="Label"] textarea').first
            assert field.input_value()==''
            field.fill('L_1');field.press('Tab')
            doc=snapshot();objects=doc['scene3d']['geometry'] if spatial else doc['objects']
            assert next(o for o in objects if o['id']==line['id'])['displayLabel']=='L_1'
            assert not errors,errors
            print('3D' if spatial else '2D','creation and manual labeling verified',flush=True)
            page.close()
    finally:browser.close()
