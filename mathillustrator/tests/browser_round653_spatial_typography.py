"""Verify spatial label layering, consistent typography and construction control alignment."""
import json
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        page.set_default_timeout(8000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on("dialog",lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        doc['scene3d']['geometry']=[{'id':'a','type':'point','xyz':[0,0,0],'name':'A'},{'id':'b','type':'point','xyz':[1,0,0],'name':'B'},{'id':'c','type':'point','xyz':[0,1,0],'name':'C','showLabel':False},{'id':'d','type':'point','xyz':[0,0,1],'name':'D','hidden':True},{'id':'m','type':'distanceMeasurement','refs':['a','b'],'name':'Distance'}]
        page.locator('#open-file').set_input_files({'name':'labels.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.locator('[data-geometry3d-label="a"]').wait_for(state='attached')
        assert page.evaluate('''()=>{const nodes=[...document.querySelectorAll('#drawing [data-geometry3d-point],#drawing [data-geometry3d-label],#drawing [data-geometry3d-measurement]')];const labels=nodes.filter(n=>n.localName==='text');return labels.length===3&&labels.every(n=>n.getAttribute('font-size')==='12'&&n.getAttribute('font-family')==='Arial, sans-serif')&&nodes.slice(-3).every(n=>n.localName==='text')}''')
        assert page.locator('[data-geometry3d-label="c"],[data-geometry3d-label="d"]').count()==0
        page.locator('[data-spatial-tool=point]').click()
        for width in (1440,1024,768):
            page.set_viewport_size({'width':width,'height':900})
            assert page.evaluate('''()=>{const a=document.querySelector('#geometry3d-plane').getBoundingClientRect(),b=document.querySelector('#geometry3d-offset').getBoundingClientRect();return a.width>0&&b.width>0&&Math.abs(a.width-b.width)<1&&Math.abs(a.top-b.top)<1&&a.height===30&&b.height===30}'''),width
        page.set_viewport_size({'width':1440,'height':900})
        page.locator('#export-open').click()
        with page.expect_download() as pending: page.locator('#export-options button',has_text='SVG').click()
        svg=ET.fromstring(pending.value.path().read_bytes())
        nodes=[n for n in svg.iter() if any(k in n.attrib for k in ('data-geometry3d-point','data-geometry3d-label','data-geometry3d-measurement'))]
        assert len(nodes)>=6 and all(n.tag.endswith('}text') for n in nodes[-3:])
        assert not errors,errors
        print('Round653 Chromium: label-last painting, visibility, typography, aligned controls at 1440/1024/768, SVG export verified')
    finally: browser.close()
