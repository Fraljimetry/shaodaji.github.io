"""Keep fitting spatial labels inside the viewport without changing authored text."""
import json, os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.on("dialog",lambda d:d.accept());page.set_default_timeout(5000)
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        name='W'*48+' α_1'
        doc['scene3d']['geometry']=[{'id':'a','type':'point','xyz':[0,0,0],'name':name},{'id':'b','type':'point','xyz':[1,1,1],'showLabel':False}]
        page.locator('#open-file').set_input_files({'name':'edges.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        label=page.locator('[data-geometry3d-label="a"]');label.wait_for(state='attached')
        assert label.text_content()==name
        bounds=label.evaluate('''e=>{const b=e.getBBox(),v=e.ownerSVGElement.viewBox.baseVal;return {x:b.x,y:b.y,w:b.width,h:b.height,vw:v.width,vh:v.height}}''')
        print(bounds)
        assert bounds['w']<bounds['vw'],bounds
        assert bounds['x']>=-1 and bounds['x']+bounds['w']<=bounds['vw']+1,bounds
        if os.getenv('MI_TYPOGRAPHY_SCREENSHOT'):page.screenshot(path=os.environ['MI_TYPOGRAPHY_SCREENSHOT'])
        page.locator('#export-open').click()
        with page.expect_download() as pending:page.locator('#export-options button',has_text='SVG').click()
        from xml.etree import ElementTree as ET
        svg=ET.fromstring(pending.value.path().read_bytes())
        node=next(n for n in svg.iter() if n.get('data-geometry3d-label')=='a')
        assert node.text==name and abs(float(node.get('x'))-float(label.get_attribute('x')))<1
        assert not errors,errors
        print('PASS: spatial label edge placement, literal identity and SVG position')
    finally:browser.close()
