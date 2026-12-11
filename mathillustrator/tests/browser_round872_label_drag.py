"""Exercise real spatial MathJax rendering and standalone SVG export."""
import json
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.wait_for_function("typeof window.MathJax?.tex2svg==='function'")
        page.locator('#scene3d-enable').check()
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        formula=r'\frac{x_1}{y^2}'
        doc['settings']['labelPlacement']='standard'
        doc['scene3d']['geometry']=[{'id':'a','type':'point','name':'A','xyz':[-2,0,0],'pointLabel':formula,'pointLabelMode':'latex'}, {'id':'b','type':'point','name':'B','xyz':[2,0,0],'pointLabel':'Plain B','pointLabelMode':'plain'}, {'id':'c','type':'point','name':'C','xyz':[0,2,0],'showLabel':False},{'id':'l','type':'segment','refs':['a','b'],'displayLabel':r'\ell_1','displayLabelMode':'latex'},{'id':'m','type':'distanceMeasurement','refs':['a','b'],'displayLabel':'d_1','displayLabelMode':'latex'}]
        page.locator('#open-file').set_input_files({'name':'labels.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.locator('#geometry3d-tool').select_option('select',force=True)
        def state():return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry']
        def item(key):return next(o for o in state() if o['id']==key)
        def settled():page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
        def drag(key):
            label=page.locator(f'[data-geometry3d-label="{key}"]');label.wait_for(state='attached');settled()
            box=label.bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
            page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+36,y+24,steps=6);page.mouse.up();settled()
        for key in ('a','b','m'):
            before=state();drag(key);assert item(key).get('labelOffset')==[36,24],(key,state())
            assert [{k:v for k,v in o.items() if k!='labelOffset'} for o in state()]==[{k:v for k,v in o.items() if k!='labelOffset'} for o in before]
            page.locator('#undo').click();settled();assert state()==before
            page.locator('#redo').click();settled();assert item(key)['labelOffset']==[36,24]
        page.locator('#export-open').click()
        with page.expect_download() as pending:page.locator('#export-options button',has_text='SVG').click()
        svg=ET.fromstring(pending.value.path().read_bytes())
        assert len([e for e in svg.iter() if e.get('data-geometry3d-label') in ('a','b','m')])==3
        print('Spatial plain and LaTeX label dragging, measurement dragging, undo, redo, export verified: PASS')
    finally:browser.close()
