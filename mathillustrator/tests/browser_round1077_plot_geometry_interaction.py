"""Actual canvas placement, drag, reparenting and plane/plot sections."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(8000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        hook='window.__round36Snapshot=()=>JSON.stringify(doc);'
        html=inline_html(legacy_search_expanded=False,expose_state=True)
        assert html.count(hook)==1
        html=html.replace(hook,hook+'''window.__rcReady=()=>!frame&&!sceneRenderPending&&spatialFrameCurrent();
        window.__rcProject=xyz=>{const p=spatialCamera(doc.scene3d).project(xyz),q=new DOMPoint(p[0],p[1]).matrixTransform($('drawing').getScreenCTM());return [q.x,q.y];};
        window.__rcSectionHit=kind=>{const scene=doc.scene3d,camera=spatialCamera(scene),bounds=scene.options.fixRegion===true?scene.options.fixedBounds:scene3DBounds(scene),svg=$('drawing'),rect=svg.getBoundingClientRect();
        for(let y=20;y<rect.height-20;y+=5)for(let x=20;x<rect.width-20;x+=5){const p=pickSpatialRelationReference(scene.geometry,camera,bounds,x,y,'intersectionCurve',[]),plot=pickSpatialPlots(x,y).length;
         if(kind==='plane'?p?.id==='plane'&&!plot:plot&&!p){const q=new DOMPoint(x,y).matrixTransform(svg.getScreenCTM());return [q.x,q.y];}}
        return null;};''',1)
        page.set_content(html,wait_until='load')
        page.locator('#scene3d-enable').check()
        state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        scene=lambda:state()['scene3d']
        ready=lambda:page.wait_for_function('window.__rcReady()')
        def project(xyz):return page.evaluate('p=>window.__rcProject(p)',xyz)
        def addplot(mode,expressions):
            page.locator('#plot-mode').select_option(mode)
            for sel,value in zip(('#command','#command-y','#command-z'),expressions):page.locator(sel).fill(value)
            page.locator('#command').press('Enter')
            return scene()['plots'][-1]['id']
        def load(doc):
            page.locator('#open-file').set_input_files({'name':'rc03.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
            page.wait_for_function('(expected)=>(JSON.parse(window.__round36Snapshot()).scene3d.geometry??[]).length===expected',arg=len(doc['scene3d'].get('geometry',[])))
            ready()
        def tool(name):
            page.locator(f'[data-spatial-tool="{name}"]').click();ready()
        def field(label):return page.locator(f'#properties [data-property-label="{label}"] input')
        def edit(label,value):
            f=field(label);f.fill(str(value));f.press('Tab');ready()
        curve=addplot('parametricCurve3d',['t','0','0'])
        graph=addplot('surface3d',['0'])
        doc=state();doc['scene3d']['plots'][0]['tMax']=3
        doc['scene3d']['plots'][1]['hidden']=True
        doc['scene3d']['options']['showLabels']=False
        load(doc)
        tool('pointOnObject');page.mouse.click(*project([1,0,0]));ready()
        q=scene()['geometry'][-1];assert q['type']=='pointOnPlot' and q['plotId']==curve,q
        assert abs(q['parameters'][0]-1)<.1,q
        tool('select')
        before=scene()['geometry'];start=project([q['parameters'][0],0,0]);end=project([2,0,0])
        page.mouse.move(*start);page.mouse.down();page.mouse.move(*end,steps=6);page.mouse.up();ready()
        after=scene()['geometry'];assert abs(after[-1]['parameters'][0]-2)<.1,(before,after)
        page.locator('#undo').click();ready();assert scene()['geometry']==before
        page.locator('#redo').click();ready();assert scene()['geometry']==after
        start=project([after[-1]['parameters'][0],0,0]);page.mouse.move(*start);page.mouse.down();page.mouse.move(*project([1.2,0,0]),steps=4);page.keyboard.press('Escape');page.mouse.up();ready();assert scene()['geometry']==after
        page.locator(f'[data-spatial-id="{q["id"]}"]').click()
        field('Expression').fill(f'PointOnPlot({graph}, 0.5, 1)');field('Expression').press('Enter');ready()
        assert scene()['geometry'][-1]['plotId']==graph
        assert field('Plot ID').input_value()==str(graph)
        expect(field('Parameter')).to_have_count(0)
        expect(field('x')).to_have_value('0.5');expect(field('y')).to_have_value('1')
        edit('x',1.25);assert scene()['geometry'][-1]['parameters']==[1.25,1]
        before=scene()['geometry'];edit('x',100);assert scene()['geometry']==before
        field('Expression').fill(f'PointOnPlot({curve}, 1.23456789123456)');field('Expression').press('Enter');ready()
        expect(field('x')).to_have_count(0);field('Parameter').focus();assert field('Parameter').input_value()=='1.23456789123456'
        print('Canvas placement, drag, cancellation, history and reparented property controls verified',flush=True)
        doc=state();doc['scene3d']['plots'][0]['hidden']=True;doc['scene3d']['plots'][1]['hidden']=False
        doc['scene3d']['plots'][1]['opacity']=.4
        doc['scene3d']['geometry']=[{'id':'a','type':'point','xyz':[0,0,0],'hidden':True},{'id':'b','type':'point','xyz':[0,1,0],'hidden':True},{'id':'c','type':'point','xyz':[0,0,1],'hidden':True},{'id':'plane','type':'plane','refs':['a','b','c'],'opacity':.4}]
        load(doc)
        def pos(kind):
            ready();p=page.evaluate('kind=>window.__rcSectionHit(kind)',kind);assert p is not None,kind;return p
        for first,second in [('plot','plane'),('plane','plot')]:
            tool('intersectionCurve');page.mouse.click(*pos(first));ready()
            assert page.locator('#geometry3d-progress').inner_text().startswith('1 of 2')
            target=pos(second);page.mouse.move(*target);ready()
            page.locator('[data-geometry3d-relation-preview="true"]').first.wait_for(state='attached')
            assert len(scene()['geometry'])==4
            page.mouse.click(*target);ready();result=scene()['geometry'][-1]
            assert len(scene()['geometry'])==5 and result['type']=='plotSectionSegment' and result['plotId']==graph and result['refs']==['plane'],result
            assert page.locator(f'[data-geometry3d-linear="{result["id"]}"]').count()>0
            page.locator('#undo').click();ready();assert len(scene()['geometry'])==4
            page.locator('#redo').click();ready();assert scene()['geometry'][-1]==result
            page.locator('#undo').click();ready()
        print('Plane/plot section preview, both selection orders, rendering and history verified',flush=True)
        # Start again from a plot-only scene; verify a point on the function
        # graph, then its differential constructions through the public input.
        doc=state();doc['scene3d'].pop('geometry',None);load(doc)
        tool('pointOnObject');page.mouse.click(*project([1,1,0]));ready()
        q=scene()['geometry'][-1];assert q['type']=='pointOnPlot' and q['plotId']==graph,q
        assert max(abs(v-1) for v in q['parameters'])<.1,q
        algebra=page.locator('#unified-algebra-input')
        for name,constructor,kind in [('N','Normal','plotNormal'),('T','TangentPlane','plotTangentPlane')]:
            definition=f'{constructor}({q["id"]})'
            algebra.fill(f'{name}={definition}');algebra.press('Enter');ready()
            obj=scene()['geometry'][-1];assert obj['type']==kind,obj
            page.locator(f'[data-spatial-id="{obj["id"]}"]').click()
            assert field('Expression').input_value()==definition
            selector='linear' if kind=='plotNormal' else 'outline'
            assert page.locator(f'[data-geometry3d-{selector}="{obj["id"]}"]').count()>0,obj
        assert not errors,errors
        print('Surface point creation, differential geometry rendering and editable expressions verified',flush=True)
    finally:browser.close()
