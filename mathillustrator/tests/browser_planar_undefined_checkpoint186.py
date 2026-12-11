"""Actual live 2D and cross-dimensional slider singularity recovery, history and JSON reopen."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(8000)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        def state():return json.loads(page.evaluate('window.__round36Snapshot()'))
        def enter(text):
            field=page.locator('#unified-algebra-input');field.fill(text);field.press('Enter')
        def objects():return {o['name']:o for o in state()['objects']}
        for text in ['t=Slider(-1,2,1,1,0.5,once)','O=(0,0)','G=(0,2)','H=(2,2)','A=(t,2)','B=(1/t,0)','L=Segment(O,B)','M=Midpoint(O,B)','C=Circle(O,B)','F=FixedLength(O,G,t)','E=FixedAngle(O,G,1/t)','R=Rotate(G,O,1/t)','D=Dilate(G,O,t)','Q=Polygon(O,B,H,G)','V=Polyline(O,B,H,G)','W=Rotate(Q,O,0.1)']:
            enter(text)
        expected_names=['O','G','H','A','B','L','M','C','F','E','R','D','Q','V','W']
        assert all(name in objects() for name in expected_names),(list(objects()),page.locator('#toast').text_content())
        ids={name:objects()[name]['id'] for name in expected_names}
        def drawing(name):return page.locator(f'#drawing [data-id="{ids[name]}"]')
        def row(name):return page.locator(f'#objects [data-id="{ids[name]}"]')
        def visible(name):expect(drawing(name).first).to_be_attached()
        def absent(name):expect(drawing(name)).to_have_count(0)
        def choose_slider():page.locator('#objects [data-slider="t"] .algebra-entry-label').click()
        def set_value(value):
            choose_slider();field=page.get_by_label('Value',exact=True);field.fill(str(value));field.press('Tab')
        for name in expected_names:visible(name)
        assert objects()['B']['xy']==[1,0]
        set_value(0)
        assert state()['algebra']['sliders'][0]['value']==0,state()
        undefined=['B','L','M','C','F','E','R','D','Q','V','W']
        for name in undefined:absent(name)
        for name in ['O','G','H','A']:visible(name)
        assert objects()['B']['xy'] is None and objects()['F']['length'] is None and objects()['E']['angle'] is None
        assert objects()['R']['amount'] is None and objects()['D']['amount'] is None
        expect(page.locator('#drawing .point-display-label[aria-label="B"]')).to_have_count(0)
        row('B').click();expect(page.locator('#properties .construction-expression-editor')).to_have_value('(1/t, 0)')
        # A malformed edit must still be rejected transactionally.
        before=state();field=page.locator('#properties .construction-expression-editor');field.fill('(1/t+missing, 0)');field.press('Tab');assert state()==before
        page.locator('#undo').click();assert state()['algebra']['sliders'][0]['value']==1;visible('B');visible('L')
        page.locator('#redo').click();assert state()['algebra']['sliders'][0]['value']==0;absent('B');absent('L')
        # Real browser file input, not an injected onchange handler.
        saved=state();set_value(1);visible('B');page.locator('#open-file').set_input_files({'name':'undefined.json','mimeType':'application/json','buffer':json.dumps(saved).encode()})
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).algebra.sliders[0].value===0")
        absent('B');absent('Q');assert state()['objects']==saved['objects']
        set_value(2)
        for name in expected_names:visible(name)
        assert objects()['B']['xy']==[.5,0];assert objects()['F']['length']==2;assert objects()['E']['angle']==.5
        expect(page.locator('#drawing .point-display-label[aria-label="B"]')).to_have_count(1)
        # Shared slider while 3D is active must not be blocked by hidden planar formulas.
        page.locator('#scene3d-enable').check();enter('P=(1/t,0,1)');spatial=page.locator('#drawing [data-geometry3d-point="g1"]');expect(spatial).to_have_count(1)
        page.locator('#objects-3d [data-slider="t"] .algebra-entry-label').click();field=page.get_by_label('Value',exact=True);field.fill('0');field.press('Tab');expect(spatial).to_have_count(0);assert objects()['B']['xy'] is None
        field=page.get_by_label('Value',exact=True);field.fill('1');field.press('Tab');expect(spatial).to_have_count(1)
        page.locator('#scene3d-enable').uncheck();visible('B');visible('F')
        # Playback continues through the singular value rather than stopping there.
        set_value(-1);choose_slider();slider=page.locator('#objects [data-slider="t"]');slider.get_by_role('button',name='Play slider t').click()
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).algebra.sliders[0].value===0",timeout=8000);absent('B')
        expect(slider.get_by_role('button',name='Pause slider t')).to_be_visible()
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).algebra.sliders[0].value>=1",timeout=8000);visible('B');visible('F')
        if slider.get_by_role('button',name='Pause slider t').count():slider.get_by_role('button',name='Pause slider t').click()
        assert not errors,errors
        print('PASS: CP186 live planar singularity, dependent rendering, strict edits, undo/redo, file reopen, cross-dimension slider and playback')
    finally:browser.close()
