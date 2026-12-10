"""Spatial sliders: actual application, singularity recovery, history and selection."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        def state(): return json.loads(page.evaluate('window.__round36Snapshot()'))
        def enter(s):
            a=page.locator('#unified-algebra-input');a.fill(s);a.press('Enter')
        def field(label):return page.locator(f'#properties [data-property-label="{label}"] input')
        for s in ['t=Slider(-2,2,1,1)','P=(t,1/t,1)','O=(0,0,0)','L=Segment(O,P)']:enter(s)
        point=page.locator('[data-geometry3d-point="g1"]');line=page.locator('[data-geometry3d-linear="g3"]')
        expect(point).to_have_count(1);expect(line).to_have_count(1)
        point_label=page.locator('[data-geometry3d-label="g1"]')
        expect(point_label).to_have_count(1)
        row=page.locator('#objects-3d [data-slider="t"]');row.locator('.algebra-entry-label').click()
        expect(field('Value')).to_have_value('1')
        def set_value(v):
            field('Value').fill(str(v));field('Value').press('Tab')
        set_value(0);expect(point).to_have_count(0);expect(line).to_have_count(0);expect(point_label).to_have_count(0)
        assert state()['scene3d']['geometry'][0]['xyzExpr']==['t','1/t','1']
        set_value(-1);expect(point).to_have_count(1);expect(line).to_have_count(1);expect(point_label).to_have_count(1)
        page.locator('#undo').click();expect(point).to_have_count(0);expect(point_label).to_have_count(0)
        page.locator('#redo').click();expect(point).to_have_count(1);expect(point_label).to_have_count(1)
        page.locator('[data-spatial-id="g1"]').click();expect(page.locator('#properties .point-coordinate-grid input').nth(0)).to_be_editable();expect(field('Expression')).to_have_value('(t, 1/t, 1)')
        before=state()['scene3d']['geometry'][0];box=point.bounding_box();assert box
        page.mouse.move(box['x']+box['width']/2,box['y']+box['height']/2);page.mouse.down();page.mouse.move(box['x']+45,box['y']+30,steps=5);page.mouse.up()
        assert state()['scene3d']['geometry'][0]==before
        row.locator('.algebra-entry-label').click();field('Name').fill('u');field('Name').press('Tab')
        assert state()['scene3d']['geometry'][0]['xyzExpr']==['u','1/u','1']
        row=page.locator('#objects-3d [data-slider="u"]');row.get_by_role('button',name='Play slider u').click()
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).algebra.sliders[0].value!==-1",timeout=5000)
        expect(row.locator('.algebra-entry-label')).not_to_have_text('u = -1')
        row.get_by_role('button',name='Pause slider u').click();stopped=state()['algebra']['sliders'][0]['value'];page.wait_for_timeout(150);assert state()['algebra']['sliders'][0]['value']==stopped
        assert not errors,errors
        print('PASS: Round693: slider creation, singularity/recovery, undo/redo, drag protection, rename and playback verified')
    finally:browser.close()
