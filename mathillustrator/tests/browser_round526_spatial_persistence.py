"""Mixed spatial geometry and plot persistence and export in Chromium."""
import json, struct
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900}, accept_downloads=True)
        page.set_default_timeout(15000)
        errors=[]
        page.on('dialog', lambda d: d.accept())
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
        page.locator('#scene3d-enable').check()
        def state(): return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']
        def settled(): page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
        settled()
        canvas=page.locator('#drawing')
        b=canvas.bounding_box(); x=b['x']+b['width']/2; y=b['y']+b['height']/2
        for i,tool in enumerate(['segment','line','ray','arrow']):
            page.locator('#geometry3d-tool').select_option(tool, force=True)
            page.mouse.click(x,y);settled()
            page.locator('[data-geometry3d-draft]').wait_for(state='attached')
            page.mouse.click(x+65,y+30);page.wait_for_function(f"JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length === {3+i}");settled()
            assert len(state()['geometry'])==3+i
            assert state()['geometry'][-1]['refs']==['g1','g2']
            assert page.locator('[data-geometry3d-linear]').count()==i+1
        assert page.locator('[data-geometry3d-arrow]').count()==1
        page.locator('#geometry3d-tool').select_option('camera', force=True)
        page.locator('#plot-mode').select_option('surface3d')
        page.locator('#command').fill('sin(x)*cos(y)')
        page.locator('#command-form button').click();settled()
        assert len(state()['plots'])==1
        before=state()
        def export(label):
            page.locator('#export-open').click()
            with page.expect_download(timeout=45000) as pending:
                page.locator('#export-options button',has_text=label).click()
            return pending.value.path().read_bytes()
        with page.expect_download() as pending:
            page.locator('#save').click()
        saved=json.loads(pending.value.path().read_bytes())
        assert saved['scene3d']==before
        assert json.loads(export('JSON project'))['scene3d']==before
        svg=ET.fromstring(export('SVG'))
        for attr,count in [('data-geometry3d-point',2),('data-geometry3d-linear',4),('data-geometry3d-arrow',1)]:
            assert sum(attr in e.attrib for e in svg.iter())==count,attr
        assert len(svg.findall('.//{http://www.w3.org/2000/svg}polygon'))>0
        png=export('PNG'); assert png[:8]==b'\x89PNG\r\n\x1a\n'
        assert min(struct.unpack('>II',png[16:24]))>100
        assert state()==before
        page.locator('#new').click()
        page.locator('#open-file').set_input_files({'name':'mixed.json','mimeType':'application/json','buffer':json.dumps(saved).encode()})
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length === 6");settled()
        assert state()==before
        assert page.locator('[data-geometry3d-linear]').count()==4
        assert page.locator('#drawing polygon').count()>0
        assert not errors,errors
        print('Round526 Chromium: mixed scene save, JSON, SVG, PNG, reopen and state preservation verified')
    finally: browser.close()
