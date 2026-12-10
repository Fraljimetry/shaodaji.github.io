"""Verify mixed mathematical/literal SVG typography and shared baselines."""
import json, os
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept());page.set_default_timeout(6000)
        html=inline_html(legacy_search_expanded=False,expose_state=True)
        hook='window.__round36Snapshot=()=>JSON.stringify(doc);'
        assert html.count(hook)==1
        html=html.replace(hook,hook+'window.__typographyFrameReady=()=>!frame&&!sceneRenderPending&&spatialFrameCurrent();',1)
        page.set_content(html,wait_until='load')
        page.locator('#scene3d-enable').check()
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        doc['scene3d']['geometry']=[{'id':i,'type':'point','xyz':p,'name':name} for i,p,name in [('a',[-3,0,0],'A'),('b',[3,0,0],'α_1'),('c',[0,4,0],'点 B'),('d',[0,-4,0],'θ')]]+[{'id':'m','type':'distanceMeasurement','refs':['a','b'],'name':'d'}]
        page.locator('#open-file').set_input_files({'name':'style.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        for key,name,style in [('a','A','italic'),('b','α_1','normal'),('c','点 B','normal'),('d','θ','italic')]:
            label=page.locator(f'[data-geometry3d-label="{key}"]');label.wait_for(state='attached')
            assert label.text_content()==name
            assert label.evaluate('e=>getComputedStyle(e).fontStyle')==style
        label=page.locator('text[data-geometry3d-measurement="m"]')
        assert label.text_content()=='d: 6'
        assert label.locator('tspan').evaluate_all('es=>es.map(e=>getComputedStyle(e).fontStyle)')==['italic','normal','normal']
        assert label.evaluate('e=>Array.from(e.children).every(t=>Math.abs(t.getStartPositionOfChar(0).y-e.getStartPositionOfChar(0).y)<.01)')
        for width,height in [(1440,900),(390,844),(320,640)]:
            page.set_viewport_size({'width':width,'height':height})
            page.wait_for_function('window.__typographyFrameReady?.()===true')
            assert label.evaluate('e=>e.isConnected&&e.getBBox().height>0')
        page.set_viewport_size({'width':1440,'height':900})
        page.wait_for_function('window.__typographyFrameReady?.()===true')
        if os.getenv('MI_TYPOGRAPHY_SCREENSHOT'):page.screenshot(path=os.environ['MI_TYPOGRAPHY_SCREENSHOT'])
        page.locator('#export-open').click()
        with page.expect_download() as pending:page.locator('#export-options button',has_text='SVG').click()
        svg=ET.fromstring(pending.value.path().read_bytes())
        node=next(n for n in svg.iter() if n.tag.endswith('}text') and n.get('data-geometry3d-measurement')=='m')
        assert ''.join(node.itertext())=='d: 6' and [n.get('font-style') for n in node]==['italic','normal','normal']
        # Hide the reference solid to isolate its measurement typography from depth occlusion.
        doc['scene3d']['geometry']=[{'id':i,'type':'point','xyz':p,'hidden':True} for i,p in zip('abcd',[[0,0,0],[2,0,0],[0,2,0],[0,0,2]])]+[{'id':'solid','type':'tetrahedron','refs':list('abcd'),'hidden':True},{'id':'area','type':'surfaceAreaMeasurement','refs':['solid']},{'id':'vol','type':'volumeMeasurement','refs':['solid']}]
        page.locator('#open-file').set_input_files({'name':'solid.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        for key,symbol in [('area','S'),('vol','V')]:
            measurement=page.locator(f'text[data-geometry3d-measurement="{key}"]');measurement.wait_for(state='attached')
            assert measurement.text_content().startswith(symbol+' = ')
            assert measurement.locator('tspan').first.text_content()==symbol
            assert measurement.locator('tspan').evaluate_all('es=>es.map(e=>getComputedStyle(e).fontStyle)')==['italic','normal','normal']
        assert not errors,errors
        print('PASS: literal names, identifier italics, upright numbers, shared baseline, viewport smoke and SVG style')
    finally:browser.close()
