"""Actual inspector alignment for parameter bounds, 3D formulas and paired constraints."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        p=browser.new_page(viewport={'width':1440,'height':900})
        p.set_default_timeout(6000)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('dialog',lambda d:d.accept())
        p.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        props=p.locator('#properties')
        state=lambda:json.loads(p.evaluate('window.__round36Snapshot()'))
        def plot(kind,values):
            p.locator('#plot-mode').select_option(kind)
            selectors=('#command','#command-y','#command-z')
            for sel,v in zip(selectors,values):p.locator(sel).fill(v)
            p.locator(selectors[len(values)-1]).press('Enter')
            item=(state()['scene3d']['plots'] if kind.endswith('3d') else state()['objects'])[-1]
            p.locator(f'[data-plot3d="{item["id"]}"]' if kind.endswith('3d') else f'#objects [data-id="{item["id"]}"]').click()
        def sizes():
            for lang in ('en','zh'):
                p.locator('#ui-language').select_option(lang,force=True)
                for w in (180,240,320):
                    p.locator('.workspace').evaluate('(e,w)=>e.style.setProperty("--mi-left-width",w+"px")',w)
                    actual=p.locator(".leftpanel").bounding_box()["width"]
                    assert abs(actual-w)<=1,(w,actual)
                    yield lang,w
        count=0
        plot('parametric',('cos(t)','sin(t)'))
        for polar in (False,True):
            props.locator('[data-property-label="Coordinate system"] select').select_option('polar' if polar else 'cartesian')
            for lang,w in sizes():
                grid=props.locator('.parametric-range-grid')
                assert grid.locator(':scope > .check').count()==0
                assert grid.evaluate("""e=>{const f=[...e.querySelectorAll(':scope>.field')].map(x=>x.getBoundingClientRect());return f.length===2&&Math.abs(f[0].y-f[1].y)<=1&&f[0].right<=f[1].left&&e.scrollWidth<=e.clientWidth+1}"""),(polar,lang,w)
                for axis in ('r' if polar else 'xy'):
                    f=props.locator(f'[data-property-label="{axis}(t)"]')
                    assert f.evaluate('e=>e.classList.contains("formula-expression-field")&&Math.abs(e.querySelector("input").getBoundingClientRect().width-e.getBoundingClientRect().width)<=1&&e.scrollWidth<=e.clientWidth+1')
                count+=1
        print('Parameter bounds checks:',count,flush=True)
        def vector_alignment(kind,values):
            plot(kind,values)
            for lang,w in sizes():
                pair=props.locator('.property-check-number-pair')
                assert pair.evaluate("""e=>{const a=e.querySelector('.check').getBoundingClientRect(),b=e.querySelector('.field').getBoundingClientRect();return a.right<=b.left+1&&Math.abs(a.y+a.height/2-b.y-b.height/2)<=1&&e.scrollWidth<=e.clientWidth+1&&[...e.children].every(c=>c.scrollWidth<=c.clientWidth+1)}"""),(kind,lang,w)
        vector_alignment('vectorField',('x','y'))
        count+=6
        p.locator('#scene3d-enable').check()
        vector_alignment('vector3d',('x','y','z'))
        count+=6
        for kind,param,values in [('parametricCurve3d','t',('2','t','pi/3')),('parametric3d','u, v',('2','u','v'))]:
            plot(kind,values)
            for mode,axes in [('cartesian','xyz'),('cylindrical','rθz'),('spherical','ρθφ')]:
                props.locator('[data-property-label="Coordinate system"] select').select_option(mode)
                for lang,w in sizes():
                    for axis in axes:
                        f=props.locator(f'[data-property-label="{axis}({param})"]')
                        assert f.evaluate('e=>e.classList.contains("formula-expression-field")&&Math.abs(e.querySelector("input").getBoundingClientRect().width-e.getBoundingClientRect().width)<=1&&e.scrollWidth<=e.clientWidth+1'),(kind,mode,lang,w,axis)
                    count+=1
        print('Parameter bounds + formula checks:',count,flush=True)
        a=p.locator('#unified-algebra-input')
        def add(s):a.fill(s);a.press('Enter')
        for s in ('A=(0,0,0)','B=(2,0,0)','C=(0,2,0)','Base=Plane(A,B,C)','Sph=Sphere(A,B)','Q=PointOnObject(Base,0.5,0.75)','R=PointOnObject(Sph,0,0,1)'):add(s)
        surface=next(o for o in state()['scene3d']['plots'] if o['kind']=='parametric3d')
        add(f'P=PointOnPlot({surface["id"]},1,1)')
        for name in ('Q','R','P'):
            obj=next(o for o in state()['scene3d']['geometry'] if o['name']==name)
            p.locator(f'[data-spatial-id="{obj["id"]}"]').click()
            for lang,w in sizes():
                group=props.locator('.spatial-constraint-grid')
                result=group.evaluate('''e=>{const a=[...e.querySelectorAll(':scope>.field>input')].map(i=>i.getBoundingClientRect());return [Math.abs(a[0].width-a[1].width)<=1,Math.abs(a[0].y-a[1].y)<=1,e.scrollWidth<=e.clientWidth+1,a[0].right<=a[1].left]}''')
                assert all(result),(name,lang,w,result)
                count+=1
        assert not errors,errors
        print('PASS',count,'layout checks')
    finally:browser.close()
