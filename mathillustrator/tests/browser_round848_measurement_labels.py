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
        doc['scene3d']['geometry']=[{'id':'a','type':'point','name':'A','xyz':[-2,0,0],'pointLabel':formula,'pointLabelMode':'latex'}, {'id':'b','type':'point','name':'B','xyz':[2,0,0],'pointLabel':formula,'pointLabelMode':'latex'}, {'id':'c','type':'point','name':'C','xyz':[0,2,0],'showLabel':False},{'id':'l','type':'segment','refs':['a','b'],'displayLabel':r'\ell_1','displayLabelMode':'latex'},{'id':'m','type':'distanceMeasurement','refs':['a','b'],'displayLabel':'d_1','displayLabelMode':'latex'}]
        page.locator('#open-file').set_input_files({'name':'labels.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        for key in ('a','b','l'):
            label=page.locator(f'svg[data-geometry3d-label="{key}"]')
            label.wait_for(state='attached')
            assert label.get_attribute('aria-label')==(formula if key!='l' else r'\ell_1')
            assert label.locator('path').count()>0
            assert float(label.get_attribute('width'))>0
        measured=page.locator('svg[data-geometry3d-label="m"]')
        measured.wait_for(state='attached')
        assert measured.get_attribute('aria-label')=='d_1 = 4'
        assert page.locator('[data-geometry3d-label="c"]').count()==0
        page.locator('#export-open').click()
        with page.expect_download() as pending:page.locator('#export-options button',has_text='SVG').click()
        svg=ET.fromstring(pending.value.path().read_bytes())
        labels=[e for e in svg.iter() if e.get('data-geometry3d-label') in ('a','b','l','m')]
        assert len(labels)==4 and all(e.tag.endswith('}svg') for e in labels)
        ids=[e.get('id') for e in svg.iter() if e.get('id')]
        assert len(ids)==len(set(ids))
        print('Spatial LaTeX rendering, legacy hidden label and SVG export verified: PASS')
    finally:browser.close()
