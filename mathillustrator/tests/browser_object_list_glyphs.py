"""Legacy object glyphs reuse approved Geometry toolbar SVGs."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

inventory = json.loads((Path(__file__).resolve().parents[1] / 'docs/quality/FGC_COVERAGE.json').read_text())
with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on("dialog", lambda d: d.accept())
        html = inline_html(expose_state=True)
        hook = 'window.__round36Snapshot=()=>JSON.stringify(doc);'
        assert html.count(hook) == 1
        html = html.replace(hook, hook + 'window.__listGlyph=(type,spatial,closed=false)=>spatial?spatialGlyphSvg(spatialObjectGlyphAliases[type]??type):toolGlyphSvg(objectGlyphTool({type,closed}));')
        page.set_content(html, wait_until='load')
        for dim, attr in [('planar','data-tool-choice'),('spatial','data-spatial-tool')]:
            if dim == 'spatial': page.locator('#scene3d-enable').check()
            mappings = {k:v['target'] for k,v in inventory[dim].items() if k!=v['target'] and v['status'] in ('merge','method')}
            for typ,target in mappings.items():
                assert page.evaluate('''([typ,target,attr,spatial])=>{const el=document.createElement('div');el.innerHTML=window.__listGlyph(typ,spatial);return el.firstElementChild.outerHTML===document.querySelector(`[${attr}="${target}"] svg`).outerHTML}''',[typ,target,attr,dim=='spatial']), (dim,typ,target)
            print(dim, len(mappings), 'legacy glyph mappings match toolbar exactly', flush=True)
        page.locator('#scene3d-enable').uncheck()
        assert page.evaluate("""()=>{const el=document.createElement('div');el.innerHTML=window.__listGlyph('spline',false,true);return el.firstElementChild.outerHTML===document.querySelector('[data-tool-choice=\"spline\"] svg').outerHTML}"""), 'Closed planar spline must use approved Spline glyph'
        page.locator('#scene3d-enable').check()
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        doc['scene3d']['geometry']=[{'id':f'p{i}','type':'point','xyz':p} for i,p in enumerate([[-3,0,0],[3,0,0],[0,0,0],[0,0,2]])]+[{'id':'l1','type':'segment','refs':['p0','p1']},{'id':'s1','type':'sphere','refs':['p2','p3']},{'id':'x1','type':'lineSphereIntersection','refs':['l1','s1'],'branch':0}]
        page.locator('#open-file').set_input_files({'name':'legacy.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        row=page.locator('[data-spatial-id="x1"] .glyph svg')
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry.some(o=>o.id==='x1')", timeout=5000)
        row.wait_for(state='attached', timeout=5000)
        assert row.inner_html()==page.locator('[data-spatial-tool="intersectionPoints"] svg').inner_html()
        assert not errors, errors
        print('Imported line-sphere intersection object row: PASS')
    finally: browser.close()
