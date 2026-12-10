"""Spatial labels share the overlap-avoidance policy and measured TeX bounds."""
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
        doc['settings']['labelPlacement']='avoid'
        doc['scene3d']['geometry']=[{'id':key,'type':'point','name':key.upper(),'xyz':[0,0,0],'pointLabel':r'\frac{x_1}{y^2}','pointLabelMode':'latex'} for key in ('a','b')]
        doc['scene3d']['geometry'][0]['labelOffset']=[0,0]
        page.locator('#open-file').set_input_files({'name':'collision.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        a=page.locator('[data-geometry3d-label="a"]');b=page.locator('[data-geometry3d-label="b"]')
        b.wait_for(state='attached')
        assert a.get_attribute('data-auto-label-offset') is None
        assert b.get_attribute('data-auto-label-offset') is not None
        def position(label):return [float(label.get_attribute(k)) for k in ('x','y')]
        assert position(a)!=position(b)
        page.locator('#export-open').click()
        with page.expect_download() as pending:page.locator('#export-options button',has_text='SVG').click()
        svg=ET.fromstring(pending.value.path().read_bytes())
        for key,label in [('a',a),('b',b)]:
            node=next(n for n in svg.iter() if n.get('data-geometry3d-label')==key)
            assert all(abs(float(node.get(k))-v)<1 for k,v in zip(('x','y'),position(label)))
        page.locator('#geometry3d-tool').select_option('select',force=True)
        initial=position(b);auto=json.loads(b.get_attribute('data-auto-label-offset'))
        box=b.bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
        page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+36,y+24,steps=6);page.mouse.up()
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry.find(o=>o.id==='b').labelOffset!==undefined")
        state=json.loads(page.evaluate('window.__round36Snapshot()'))
        actual=next(o for o in state['scene3d']['geometry'] if o['id']=='b')['labelOffset']
        assert actual==[auto[0]+36,auto[1]+24],(actual,auto)
        assert all(abs(v-w-d)<1 for v,w,d in zip(position(b),initial,[36,24])),(position(b),initial)
        print('PASS: measured spatial labels, manual placement, SVG parity and drag continuity')
    finally:browser.close()
