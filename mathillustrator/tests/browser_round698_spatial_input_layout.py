"""Spatial Properties uses the full-row expression layout and dynamic SVG export."""
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        entry=page.locator('#unified-algebra-input')
        for definition in ['t=Slider(0,2,1,1)','A=(0,0,0)','B=(t,0,0)','L=Segment(A,B)']:
            entry.fill(definition);entry.press('Enter')
        page.locator('[data-spatial-id="g2"]').click()
        field=page.locator('#properties [data-property-label="Expression"]')
        assert field.locator('input').input_value()=='(t, 0, 0)'
        assert field.evaluate('(el)=>getComputedStyle(el).flexDirection')=='column'
        assert field.locator('input').evaluate('(el)=>el.offsetWidth>=el.parentElement.clientWidth-2')
        entry.fill('Rotate(A,L,');entry.press('End')
        assert 'amount=angle (rad)' in page.locator('.unified-entry-form .input-assist-status').inner_text()
        entry.fill('');entry.press('Escape')
        page.locator('#export-open').click()
        with page.expect_download() as pending:page.locator('#export-options button',has_text='SVG').click()
        svg=ET.fromstring(pending.value.path().read_bytes())
        assert any(e.get('data-geometry3d-point')=='g2' for e in svg.iter())
        assert not errors,errors
        print('PASS: Round698: full-row expression, named argument hint and formula-driven SVG point verified')
    finally:browser.close()
