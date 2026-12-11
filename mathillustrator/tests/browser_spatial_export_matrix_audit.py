"""Verify scaled raster dimensions and label/background fidelity in spatial exports."""
import io,json
from PIL import Image
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html,launch_chromium

with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1280,'height':800},accept_downloads=True)
        page.set_default_timeout(12000)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        snap=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        doc=snap();doc['scene3d']['geometry']=[{'id':'a','type':'point','xyz':[0,0,0],'name':'α  A'},{'id':'b','type':'point','xyz':[1,0,0],'name':'β'},{'id':'c','type':'point','xyz':[0,1,0],'name':'C','showLabel':False},{'id':'d','type':'point','xyz':[0,0,1],'name':'D','hidden':True},{'id':'m','type':'distanceMeasurement','refs':['a','b'],'name':'Distance'}]
        page.locator('#open-file').set_input_files({'name':'matrix.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.locator('[data-geometry3d-label="a"]').wait_for(state='attached')
        def export(label):
            page.locator('#export-open').click()
            with page.expect_download(timeout=45000) as pending:page.locator('#export-options button',has_text=label).click()
            return pending.value.path().read_bytes()
        for theme in ('light','dark'):
            page.locator('#theme').select_option(theme)
            for bg in ('#ffffff','#000000'):
                if snap()['settings']['background']!=bg:page.locator('#background').click()
                for transparent in (False,True):
                    page.locator('#export-transparent').set_checked(transparent)
                    page.locator('#export-scale').select_option('2')
                    before=snap();svg=ET.fromstring(export('SVG'))
                    labels=[e for e in svg.iter() if 'data-geometry3d-label' in e.attrib]
                    assert {e.get('data-geometry3d-label') for e in labels}=={'a','b','m'} and len(labels)==3,[(e.attrib,e.text) for e in labels]
                    assert any(e.text=='α  A' and e.get('{http://www.w3.org/XML/1998/namespace}space')=='preserve' for e in labels)
                    assert all(e.get('font-size')=='12' for e in labels)
                    assert any(e.get('data-geometry3d-measurement')=='m' and e.get('aria-label')=='Distance: 1' for e in labels)
                    assert not any(e.get('data-geometry3d-point')=='d' for e in svg.iter())
                    img=Image.open(io.BytesIO(export('PNG'))).convert('RGBA')
                    assert img.size==(round(float(svg.get('width'))*2),round(float(svg.get('height'))*2)),img.size
                    pix=img.getpixel((2,2));assert pix[3]==(0 if transparent else 255),pix
                    if not transparent:assert pix[:3]==((255,255,255) if bg=='#ffffff' else (0,0,0)),pix
                    assert snap()==before
                    print('PASS',theme,bg,'transparent' if transparent else 'opaque',img.size,flush=True)
        assert not errors,errors
        print("PASS: spatial export theme/background/transparency matrix",flush=True)
    finally:browser.close()
