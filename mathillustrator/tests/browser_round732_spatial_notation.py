"""Verify actual spatial measurement notation and plain authored label identity."""
import json
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        page.set_default_timeout(8000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on("dialog",lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        doc['scene3d']['geometry']=[{'id':'a','type':'point','xyz':[0,0,0],'name':'A','showLabel':False},{'id':'b','type':'point','xyz':[1e-7,0,0],'name':'B','showLabel':False},{'id':'c','type':'point','xyz':[0,4,0],'name':'α_1'},{'id':'e','type':'point','xyz':[3,4,0],'name':'E','showLabel':False},{'id':'f','type':'point','xyz':[3,4,3],'name':'F','showLabel':False},{'id':'m','type':'distanceMeasurement','refs':['a','b'],'name':'d'},{'id':'n','type':'angleMeasurement','refs':['c','e','f'],'name':'θ'}]
        page.locator('#open-file').set_input_files({'name':'notation.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        expected={'m':'d: 1 × 10⁻⁷','n':'θ: 90°'}
        for key,value in expected.items():
            label=page.locator(f'text[data-geometry3d-measurement="{key}"]')
            label.wait_for(state='attached')
            assert label.text_content()==value,label.text_content()
            assert label.evaluate('e=>e.getBBox().width>0')
        assert page.locator('[data-geometry3d-label="c"]').text_content()=='α_1'
        # Optional screenshot for human inspection; no permanent output by default.
        import os
        if os.getenv('MI_TYPOGRAPHY_SCREENSHOT'): page.screenshot(path=os.environ['MI_TYPOGRAPHY_SCREENSHOT'])
        page.locator('#export-open').click()
        with page.expect_download() as pending: page.locator('#export-options button',has_text='SVG').click()
        svg=ET.fromstring(pending.value.path().read_bytes())
        for key,value in expected.items():
            assert any(n.tag.endswith('}text') and n.get('data-geometry3d-measurement')==key and ''.join(n.itertext())==value for n in svg.iter())
        assert not errors,errors
        print('Round732 PASS: mathematical notation, literal name preservation and SVG export verified')
    finally: browser.close()
