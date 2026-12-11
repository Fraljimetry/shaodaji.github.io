"""Default spatial math names and explicit label visibility through real UI and export."""
import json
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        page.on('dialog',lambda d:d.accept())
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True),wait_until='load')
        page.wait_for_function("typeof window.MathJax?.tex2svg==='function'")
        from browser_smoke import cmd
        for name,x in [('A_1',-2),('B_2',0),('C',2)]:
            cmd(page,f'{name}=({x},0)')
        planar=json.loads(page.evaluate('window.__round36Snapshot()'))
        for obj in planar['objects']:
            if obj.get('name')=='B_2':obj['pointLabelMode']='plain'
            if obj.get('name')=='C':
                obj['name']='Point C';obj.pop('pointLabel',None) # legacy name-derived label
        page.locator('#open-file').set_input_files({'name':'planar.json','mimeType':'application/json','buffer':json.dumps(planar).encode()})
        expect(page.locator('svg.point-display-label[aria-label="A_1"]')).to_have_count(1)
        expect(page.locator('text.point-display-label[aria-label="B_2"]')).to_have_count(1)
        expect(page.locator('text.point-display-label[aria-label="Point C"]')).to_have_count(1)
        page.locator('#scene3d-enable').check()
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        doc['scene3d']['geometry']=[
            {'id':'a','type':'point','name':'A_1','xyz':[-2,0,0],'pointLabelMode':'latex'},
            {'id':'b','type':'point','name':'B_2','xyz':[2,0,0],'pointLabelMode':'plain'},
            {'id':'c','type':'point','name':'Point C','xyz':[0,2,0],'pointLabelMode':'latex'},
            {'id':'l','type':'segment','refs':['a','b'],'displayLabel':'old','displayLabelMode':'latex','showLabel':False},
            {'id':'m','type':'distanceMeasurement','refs':['a','b'],'name':'d_1','displayLabelMode':'latex'},
            {'id':'n','type':'distanceMeasurement','refs':['a','b'],'name':'Distance N','displayLabelMode':'latex'},
            {'id':'h','type':'point','name':'H','xyz':[0,-2,0],'pointLabelMode':'latex','showLabel':False},
            {'id':'q','type':'distanceMeasurement','refs':['a','b'],'name':'q_1','displayLabelMode':'plain'},
            {'id':'greek','type':'point','name':'α_12','xyz':[0,0,2],'pointLabelMode':'latex'}]
        page.locator('#open-file').set_input_files({'name':'labels.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        expect(page.locator('svg[data-geometry3d-label="a"]')).to_have_attribute('aria-label','A_1')
        expect(page.locator('svg[data-geometry3d-label="greek"]')).to_have_attribute('aria-label','α_12')
        expect(page.locator('text[data-geometry3d-label="b"]')).to_have_text('B_2')
        expect(page.locator('text[data-geometry3d-label="c"]')).to_have_text('Point C')
        expect(page.locator('[data-geometry3d-label="l"]')).to_have_count(0)
        page.locator('[data-spatial-id="l"] .object-label').click()
        label=page.locator('#properties [data-property-label="Label"] input')
        expect(label).to_have_value('')
        fmt=page.locator('#properties [data-property-label="Label format"] select')
        fmt.select_option('plain');fmt.select_option('latex')
        expect(page.locator('[data-geometry3d-label="l"]')).to_have_count(0)
        hidden=next(o for o in json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry'] if o['id']=='l')
        assert hidden['showLabel'] is False and hidden['displayLabel']=='old',hidden
        label.fill(r'\ell_1');label.press('Tab')
        expect(page.locator('svg[data-geometry3d-label="l"]')).to_have_attribute('aria-label',r'\ell_1')
        expect(page.locator('svg[data-geometry3d-label="m"]')).to_have_attribute('aria-label','d_1: 4')
        expect(page.locator('text[data-geometry3d-label="n"]')).to_have_text('Distance N: 4')
        expect(page.locator('text[data-geometry3d-label="q"]')).to_have_text('q_1: 4')
        # Format changes must not freeze an automatic name or reveal hidden labels.
        for object_id, field, mode in [('a','pointLabel','pointLabelMode'),('m','displayLabel','displayLabelMode'),('h','pointLabel','pointLabelMode')]:
            page.locator(f'[data-spatial-id="{object_id}"] .object-label').click()
            fmt=page.locator('#properties [data-property-label="Label format"] select')
            fmt.select_option('plain')
            live=next(o for o in json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry'] if o['id']==object_id)
            assert field not in live and live[mode]=='plain',live
            fmt.select_option('latex')
            live=next(o for o in json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry'] if o['id']==object_id)
            assert field not in live and live[mode]=='latex',live
            if object_id=='h':
                assert live['showLabel'] is False,live
                expect(page.locator('[data-geometry3d-label="h"]')).to_have_count(0)
        page.locator('[data-spatial-id="l"] .object-label').click()
        fmt=page.locator('#properties [data-property-label="Label format"] select')
        fmt.select_option('plain');fmt.select_option('latex')
        expect(page.locator('svg[data-geometry3d-label="l"]')).to_have_attribute('aria-label',r'\ell_1')
        page.locator('#export-open').click()
        with page.expect_download() as pending:page.locator('#export-options button',has_text='SVG').click()
        svg=ET.fromstring(pending.value.path().read_bytes())
        labels={e.get('data-geometry3d-label'):e for e in svg.iter() if e.get('data-geometry3d-label')}
        assert all(labels[k].tag.endswith('}svg') for k in ('a','l','m'))
        assert all(labels[k].tag.endswith('}text') for k in ('n','q'))
        # Representative construction families share custom label semantics.
        points=[{'id':f'p{i}','type':'point','xyz':xyz,'showLabel':False} for i,xyz in enumerate([[0,0,0],[2,0,0],[0,2,0],[0,0,2],[2,2,0]])]
        specs=[('tri','triangle',['p0','p1','p2']),('poly','polygon',['p0','p1','p4','p2']),('plane','plane',['p0','p1','p2']),('plane2','plane',['p0','p1','p3']),('circle','circle',['p0','p1','p2']),('sphere','sphere',['p0','p1']),('tet','tetrahedron',['p0','p1','p2','p3']),('box','cuboid',['p0','p1','p2','p3']),('intersection','planeIntersection',['plane','plane2']),('section','planeSphereCircle',['plane','sphere']),('vector','arrow',['p0','p3']),('volume','volumeMeasurement',['box']),('prism','prism',['p0','p1','p2','p3']),('pyramid','pyramid',['p0','p1','p4','p2','p3']),('cone','cone',['p0','p3','p1']),('cylinder','cylinder',['p0','p3','p1']),('angle','angleMeasurement',['p1','p0','p2']),('area','surfaceAreaMeasurement',['box'])]
        constructions=[{'id':key,'type':kind,'refs':refs,'displayLabel':r'X_1','displayLabelMode':'latex'} for key,kind,refs in specs]
        constructions.append({'id':'copy','type':'triangle','transform':'translatedPoint','refs':['tri','vector'],'displayLabel':r'X_1','displayLabelMode':'latex'})
        doc['scene3d']['geometry']=points+constructions
        page.locator('#open-file').set_input_files({'name':'families.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        for obj in constructions:
            expect(page.locator(f'svg[data-geometry3d-label="{obj["id"]}"]')).to_have_count(1)
        page.locator('[data-spatial-id="volume"] .object-label').click()
        page.locator('#properties [data-property-label="Label format"] select').select_option('plain')
        expect(page.locator('text[data-geometry3d-label="volume"]')).to_have_attribute('aria-label','X_1 = 8')
        page.locator('#export-open').click()
        with page.expect_download() as pending:page.locator('#export-options button',has_text='SVG').click()
        svg=ET.fromstring(pending.value.path().read_bytes())
        for obj in constructions:
            assert sum(e.get('data-geometry3d-label')==obj['id'] for e in svg.iter())==1,obj
        # A degenerate construction must lose its label, then recover after repair.
        doc['scene3d']['geometry']=points+constructions
        points[3]['xyz']=[0,0,0]
        page.locator('#open-file').set_input_files({'name':'degenerate.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        for key in ('cone','cylinder','prism','pyramid','tet','box','volume','area'):
            expect(page.locator(f'[data-geometry3d-label="{key}"]')).to_have_count(0)
        points[3]['xyz']=[0,0,2]
        page.locator('#open-file').set_input_files({'name':'repaired.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        for key in ('cone','cylinder','prism','pyramid','tet','box','volume','area'):
            expect(page.locator(f'svg[data-geometry3d-label="{key}"]')).to_have_count(1)
        assert not errors,errors
        print('PASS: automatic math names, literal names, legacy hidden label recovery and SVG export')
    finally:browser.close()
