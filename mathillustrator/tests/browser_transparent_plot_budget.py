"""Transparent plots stay editable and preserve camera bounds without invisible SVG primitives."""
import json
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        page.set_default_timeout(15000)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('dialog', lambda d: d.accept())
        page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
        page.locator('#scene3d-enable').check()
        doc = json.loads(page.evaluate('window.__round36Snapshot()'))
        scene = doc['scene3d']
        scene['options'].update(detail=8, opacity=1, cube=True, grid=False, axes=False)
        bounds = {axis+edge:v for axis in 'xyz' for edge,v in [('Min',-4),('Max',4)]}
        common = dict(bounds=bounds,color='#123456',hidden=False,locked=False,colorRange=False)
        scene['plots'] = [dict(common,id=1,name='Surface',kind='surface3d',a='x+y',b='',c='',opacity=.4),dict(common,id=2,name='Vector',kind='vector3d',a='1',b='0',c='0',opacity=.7,density=5,normalized=True,lineWidth=1.5)]
        scene['nextId'] = 3
        def load(opacity, surface, vector):
            scene['options']['opacity'] = opacity
            scene['plots'][0]['opacity'] = surface
            scene['plots'][1]['opacity'] = vector
            page.locator('#open-file').set_input_files({'name':'opacity.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
            page.wait_for_function('''([globalOpacity, surface, vector])=>{const s=JSON.parse(window.__round36Snapshot()).scene3d;return s.plots.length===2&&s.options.opacity===globalOpacity&&s.plots[0].opacity===surface&&s.plots[1].opacity===vector}''',arg=[opacity,surface,vector])
        def export():
            page.locator('#export-open').click()
            with page.expect_download(timeout=45000) as pending:
                page.locator('#export-options button',has_text='SVG').click()
            return ET.parse(pending.value.path()).getroot()
        def ready(polygons):
            page.wait_for_function('''expected=>{const drawing=document.querySelector('#drawing');return (drawing.querySelectorAll('polygon').length>0)===expected && !document.querySelector('#render-info').textContent.includes('rendering')}''',arg=polygons)
        ns='{http://www.w3.org/2000/svg}'
        load(1,.4,.7);ready(True)
        original=export()
        assert original.findall('.//'+ns+'polygon')
        assert any(n.get('class')=='field-arrow-3d' and n.tag==ns+'polygon' for n in original.iter()), 'Mixed split arrow silhouette missing'
        def cube(root):
            return [n.attrib for n in root.iter(ns+'line') if n.get('stroke')=='#97a2af']
        cube_original=cube(original);assert len(cube_original)==12
        for opacity,surface,vector in [(1,0,0),(0,.4,.7)]:
            load(opacity,surface,vector);ready(False)
            root=export()
            assert not root.findall('.//'+ns+'polygon')
            assert cube(root)==cube_original
            assert len(json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['plots'])==2
        load(1,.4,.7);ready(True)
        restored=export();assert restored.findall('.//'+ns+'polygon') and cube(restored)==cube_original
        # Non-grid-aligned crossing forces real split polygons and mesh paths.
        scene['options'].update(mesh=True, projection='orthographic')
        scene['plots'][0].update(a='x',opacity=.5)
        scene['plots'][1]=dict(common,id=2,name='Crossing',kind='surface3d',a='-x+0.37',b='',c='',opacity=.5)
        page.locator('#open-file').set_input_files({'name':'crossing.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.wait_for_function("document.querySelector('#drawing g > polygon[stroke=none] + path[stroke-width=\"0.45\"]') !== null")
        crossed=export()
        groups=[g for g in crossed.iter(ns+'g') if g.find(ns+'polygon') is not None and g.find(ns+'path') is not None]
        assert groups, 'Split surface mesh paths missing from SVG export'
        for g in groups:
            polygon=g.find(ns+'polygon'); path=g.find(ns+'path')
            assert polygon.get('stroke')=='none'
            assert path.get('fill')=='none'
            assert path.get('stroke-width')=='0.45'
        assert not errors, errors
        print('PASS: local/global zero opacity, retained plot definitions and camera cube, SVG restoration')
    finally:
        browser.close()
