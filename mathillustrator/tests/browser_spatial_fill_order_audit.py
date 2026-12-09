"""Spatial translucent construction fills cannot overpaint construction ink."""
import json
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium
with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        page.set_default_timeout(8000)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        points=[[-1,-1,0],[1,-1,0],[0,1,0],[-.5,0,0],[.5,0,0]]
        scene=doc['scene3d'];scene['geometry']=[{'id':str(i),'type':'point','xyz':p,'name':str(i)} for i,p in enumerate(points)]+[{'id':'s','type':'segment','refs':['3','4']},{'id':'t','type':'triangle','refs':['0','1','2']}]
        for order in (scene['geometry'],list(reversed(scene['geometry']))):
            scene['geometry']=order
            page.locator('#open-file').set_input_files({'name':'layers.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
            page.locator('[data-geometry3d-fill="t"]').wait_for(state='attached')
            assert page.evaluate('''()=>{const nodes=[...document.querySelectorAll('#drawing [data-geometry3d-fill],#drawing [data-geometry3d-linear],#drawing [data-geometry3d-outline],#drawing [data-geometry3d-point],#drawing [data-geometry3d-label]')];const rank=n=>n.hasAttribute('data-geometry3d-fill')?0:n.hasAttribute('data-geometry3d-point')?2:n.hasAttribute('data-geometry3d-label')?3:1;return nodes.every((n,i)=>!i||rank(n)>=rank(nodes[i-1]))}'''),'Construction fill overpaints ink'
            page.locator('#export-open').click()
            with page.expect_download() as pending: page.locator('#export-options button',has_text='SVG').click()
            root=ET.fromstring(pending.value.path().read_bytes()); ranks=[]
            for n in root.iter():
                for rank,keys in enumerate([['fill'],['linear','outline'],['point'],['label']]):
                    if any('data-geometry3d-'+k in n.attrib for k in keys): ranks.append(rank)
            assert ranks==sorted(ranks) and set(ranks)=={0,1,2,3},ranks
        assert not errors,errors
        print('Spatial construction fill/stroke/point/label layering and SVG verified in both storage orders')
    finally: browser.close()
