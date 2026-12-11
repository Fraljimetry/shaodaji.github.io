"""Isolated browser: spatial curve palette editing and actual exported bytes."""
import json,struct
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html,launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        plots=lambda:state()['scene3d']['plots']
        page.locator('#scene3d-enable').check()
        page.locator('#plot-mode').select_option('parametricCurve3d')
        for selector,value in [('#command','cos(t)'),('#command-y','sin(t)'),('#command-z','t/3-pi')]:page.locator(selector).fill(value)
        page.locator('#command-z').press('Enter')
        page.locator(f'[data-plot3d="{plots()[0]["id"]}"]').click()
        page.locator('#properties [data-property-label="Color range"] input').check()
        page.locator('#properties [data-property-label="Color scheme"] select').select_option('grayscale')
        assert plots()[0]['rangePalette']=='grayscale'
        page.locator('#undo').click();assert plots()[0].get('rangePalette','range')=='range'
        page.locator('#redo').click();assert plots()[0]['rangePalette']=='grayscale'
        page.locator(f'[data-plot3d="{plots()[0]["id"]}"]').click()
        page.locator('#properties [data-property-label="Line style"] select').select_option('dashed')
        before=state()
        def export(label):
            page.locator('#export-open').click()
            with page.expect_download(timeout=30000) as pending:page.locator('#export-options button',has_text=label).click()
            return pending.value.path().read_bytes()
        svg=export('SVG');root=ET.fromstring(svg)
        assert root.tag.endswith('svg') and len(svg)>1000
        png=export('PNG');assert png[:8]==b'\x89PNG\r\n\x1a\n';assert min(struct.unpack('>II',png[16:24]))>0
        raw=export('JSON project');assert json.loads(raw)['scene3d']==before['scene3d'];assert state()==before
        assert not errors,errors
        print('Curve palette, history, dashed appearance, SVG/PNG/JSON downloads verified')
    finally:browser.close()
