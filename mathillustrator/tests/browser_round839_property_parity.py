"""Compare point field order and exact expression focus behavior in both dimensions."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(expose_state=True),wait_until='load')
        entry=page.locator('#unified-algebra-input')
        for spatial in (False,True):
            if spatial: page.locator('#scene3d-enable').check()
            tail=',3' if spatial else ''
            entry.fill('A=(1.123456789123,2'+tail+')');entry.press('Enter')
            page.locator('[data-spatial-id="g1"]' if spatial else '#objects .object').first.click()
            props=page.locator('#properties')
            order=props.evaluate('''r=>Array.from(r.children).map(e=>e.dataset.propertyLabel|| (e.classList.contains('point-coordinate-grid')?'coordinates':null)).filter(Boolean)''')
            assert order[:5]==['Name','Label format','Label','Expression','coordinates'],order
            expr=props.locator('.construction-expression-editor')
            assert '1.123457,' in expr.input_value(),expr.input_value()
            expr.focus();assert '1.123456789123,' in expr.input_value(),expr.input_value()
            expr.press('Tab');assert '1.123457,' in expr.input_value(),expr.input_value()
        # Specialized planar text uses the same identity order, with a multiline editor.
        page.locator('#scene3d-enable').uncheck()
        entry.fill('N=Node(1,2,"N")');entry.press('Enter')
        page.locator('#objects .object').filter(has=page.locator('.object-label strong',has_text='N')).first.click()
        order=props.evaluate('r=>Array.from(r.children).map(e=>e.dataset.propertyLabel).filter(Boolean)')
        assert order[:3]==['Name','Label format','Label'],order
        label=props.locator('[data-property-label="Label"] textarea')
        label.fill('Alpha');label.press('Tab')
        assert label.input_value()=='Alpha'
        assert any(o.get('text')=='Alpha' for o in json.loads(page.evaluate('window.__round36Snapshot()'))['objects'])
        page.locator('#scene3d-enable').check()
        # All editable spatial geometry panels must start with the identity trio.
        fixture=Path(__file__).parent/'fixtures'/'spatial_properties_audit.json'
        page.locator('#open-file').set_input_files(str(fixture))
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry.length === 72")
        page.locator('#show-hidden').check()
        objects=json.loads(fixture.read_text())['scene3d']['geometry']
        for obj in objects:
            page.locator(f'[data-spatial-id="{obj["id"]}"] .object-label').evaluate('e=>e.click()')
            order=props.evaluate('r=>Array.from(r.children).map(e=>e.dataset.propertyLabel).filter(Boolean)')
            assert order[:3]==['Name','Label format','Label'],(obj['type'],order)
            if obj['type'].endswith('Measurement'):
                line_backed=obj['type'] in ('distanceMeasurement','angleMeasurement')
                assert props.locator('[data-property-label="Width"] input').count()==int(line_backed),obj['type']
                assert props.locator('[data-property-label="Line style"] select').count()==int(line_backed),obj['type']
        print(f'{len(objects)} spatial geometry panels: identity trio and six measurement appearances verified')
        print('Both dimensions: label order and expression precision verified: PASS')
    finally: browser.close()
