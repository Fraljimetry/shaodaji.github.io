"""Chinese editor chrome and dynamic spatial inspectors; preserve user data."""
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser

SCAN = r'''()=>{
 const leaks=[];const check=(s)=>{s=s.trim();if(/[A-Za-z]{2,}/.test(s)&&!/[\u3400-\u9fff]/.test(s)&&!['MathIllustrator','SJ','tikz-cd','JSON','CSV','sin(x)','sin(x)*cos(y)','SVG','PNG','JPEG','WebP'].includes(s))leaks.push(s)};
 for(const e of document.querySelectorAll('body *')){
  if(!e.getClientRects().length||getComputedStyle(e).visibility==='hidden'||e.closest('svg'))continue;
  for(const n of e.childNodes)if(n.nodeType===3)check(n.textContent);
  for(const k of ['title','aria-label','placeholder'])if(e.hasAttribute(k))check(e.getAttribute(k));
 }return [...new Set(leaks)];
}'''
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(5000)
        page.on("dialog",lambda d:d.accept())
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True),wait_until='load')
        language=page.locator('#ui-language')
        for lang in ('zh','en','zh'):
            language.select_option(lang)
            page.locator('#scene3d-enable').uncheck()
            if lang=='zh':assert not page.evaluate(SCAN),page.evaluate(SCAN)
            page.locator('#scene3d-enable').check()
            if lang=='zh':assert not page.evaluate(SCAN),page.evaluate(SCAN)
            expect(page.locator('[data-spatial-tool="sphere"]')).to_have_attribute('aria-label','球' if lang=='zh' else 'Sphere')
            expect(page.locator('[data-spatial-tool="camera"]')).to_have_attribute('title','镜头 (H)' if lang=='zh' else 'Camera (H)')
        entry=page.locator('#unified-algebra-input')
        # Descriptive assistance is localized; inserted commands remain canonical.
        for spatial in (False, True):
            page.locator('#scene3d-enable').set_checked(spatial)
            for lang in ('zh','en','zh'):
                language.select_option(lang)
                entry.fill('Segment(')
                expect(page.locator('#unified-algebra-input-suggestions + .input-assist-status')).to_have_text('Segment([点 A], 点 B)' if lang=='zh' else 'Segment([point A], point B)')
                entry.fill(']')
                expect(page.locator('#unified-algebra-input-suggestions + .input-assist-status')).to_have_text('括号不匹配' if lang=='zh' else 'Mismatched closing bracket')
                entry.fill('Seg')
                expect(page.locator('#unified-algebra-input-suggestions .input-assist-option').first).to_have_text('Segment(…)')
                entry.fill('')
        print('Localized input hints and canonical suggestions verified',flush=True)
        # Exercise the current Algebra/Find UI rather than historical always-on search.
        page.locator('#scene3d-enable').uncheck()
        for expression in ('A=(0,0)','B=(2,0)','s=Segment(A,B)'):
            entry.fill(expression);entry.press('Enter')
        for lang, labels in (('zh',('隐藏','锁定','删除')),('en',('Hide','Lock','Delete')),('zh',('隐藏','锁定','删除'))):
            language.select_option(lang)
            row=page.locator('#objects .object').first
            row.locator('.object-menu-toggle').click()
            menu=page.locator('#object-action-menu')
            for action,label in zip(('visibility','lock','delete'),labels):
                expect(menu.locator(f'[data-action="{action}"]')).to_have_attribute('aria-label',label)
            page.keyboard.press('Escape')
        page.locator('#new').click()
        page.locator('#scene3d-enable').check()
        print('Current planar object menu localization verified',flush=True)
        for expression in ('A=(0,0,0)','B=(1,2,3)','s=Segment(A,B)','a=Slider(0,10,1,2)'):
            entry.fill(expression);entry.press('Enter')
        rows=page.locator('#objects-3d .object');expect(rows).to_have_count(4)
        for row in rows.all():
            row.click();assert not page.evaluate(SCAN),page.evaluate(SCAN)
        import json
        doc=json.loads(page.evaluate("window.__round36Snapshot()"))
        points=[{'id':f'p{i}','type':'point','xyz':xyz,'showLabel':False} for i,xyz in enumerate([[0,0,0],[2,0,0],[0,2,0],[0,0,2],[2,2,0]])]
        specs=[('tri','triangle',['p0','p1','p2']),('poly','polygon',['p0','p1','p4','p2']),('plane','plane',['p0','p1','p2']),('plane2','plane',['p0','p1','p3']),('circle','circle',['p0','p1','p2']),('sphere','sphere',['p0','p1']),('tet','tetrahedron',['p0','p1','p2','p3']),('box','cuboid',['p0','p1','p2','p3']),('intersection','planeIntersection',['plane','plane2']),('section','planeSphereCircle',['plane','sphere']),('vector','arrow',['p0','p3']),('volume','volumeMeasurement',['box']),('prism','prism',['p0','p1','p2','p3']),('pyramid','pyramid',['p0','p1','p4','p2','p3']),('cone','cone',['p0','p3','p1']),('cylinder','cylinder',['p0','p3','p1']),('angle','angleMeasurement',['p1','p0','p2']),('area','surfaceAreaMeasurement',['box'])]
        constructions=[{'id':key,'type':kind,'refs':refs,'displayLabel':r'X_1','displayLabelMode':'latex'} for key,kind,refs in specs]
        constructions.append({'id':'copy','type':'triangle','transform':'translatedPoint','refs':['tri','vector'],'displayLabel':r'X_1','displayLabelMode':'latex'})
        for i,obj in enumerate(constructions):obj['name']=f'G_{i+1}'
        doc['scene3d']['geometry']=points+constructions
        page.locator('#open-file').set_input_files({'name':'families.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        for obj in constructions:
            page.locator(f'[data-spatial-id="{obj["id"]}"] .object-label').click()
            leaks=page.evaluate(SCAN)
            assert not leaks,(obj["type"],leaks)
            print(obj["type"],"verified",flush=True)
        page.locator("#export-open").click()
        assert not page.evaluate(SCAN),page.evaluate(SCAN)
        expect(page.locator('#export-options button').first).to_have_attribute('title','导出当前插图')
        expect(page.locator('#export-options button').nth(5)).to_have_text('JSON')
        expect(page.locator('#export-options button').last).to_have_text('复制')
        expect(page.locator('#export-options button').nth(4)).to_have_attribute('title','尚未实现，或当前场景无法以此格式表示')
        print('Export localization verified',flush=True)
        assert not errors,errors
        print('Chinese chrome, reversible translation and spatial inspectors verified')
        print('PASS',flush=True)
    finally:browser.close()
