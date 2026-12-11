"""Current planar canvas constraints: actual drag, roots, history and cancellation."""
import json, math
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser, cmd

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(8000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        def state(): return json.loads(page.evaluate('window.__round36Snapshot()'))
        def objects(): return state()['objects']
        def tool(name): page.locator(f'[data-tool-choice="{name}"]').click();page.wait_for_timeout(150)
        def mark(id): return page.locator(f'#drawing circle[data-id="{id}"]')
        def pos(id,angle=0,edge=False):
            return mark(id).evaluate('''(e,[a,edge])=>{const r=edge?e.r.baseVal.value:0;const p=new DOMPoint(e.cx.baseVal.value+r*Math.cos(a),e.cy.baseVal.value+r*Math.sin(a)).matrixTransform(e.getScreenCTM());return [p.x,p.y]}''',[angle,edge])
        for text in ['A=(-1,0)','B=(-1,3)','C=(2,0)','D=(2,3)','Circle(A,B)','Circle(C,D)']: cmd(page,text);page.wait_for_timeout(100)
        circles=[o['id'] for o in objects() if o['type']=='circle']; assert len(circles)==2
        initial=objects(); page.locator('#auto-pan').uncheck(); tool('generalIntersection')
        for id, angle in zip(circles,[math.pi*.5,math.pi*.25]):
            p=pos(id,angle,True); page.mouse.move(*p);page.wait_for_timeout(100);page.mouse.click(*p);page.wait_for_timeout(150)
        roots=[o for o in objects() if o['type']=='generalIntersection'];assert len(roots)==2,objects()
        assert {o['rootIndex'] for o in roots}=={0,1};assert all(o['refs']==circles for o in roots)
        a,b=pos(circles[0]),pos(circles[1]);radius=math.dist(a,pos(circles[0],0,True))
        expected_y=math.sqrt(radius**2-(math.dist(a,b)/2)**2)
        actual=[pos(o['id']) for o in roots]
        assert all(abs(p[0]-(a[0]+b[0])/2)<1 for p in actual),actual
        assert all(abs(y-z)<1 for y,z in zip(sorted(p[1] for p in actual),[a[1]-expected_y,a[1]+expected_y])),actual
        after=objects();page.locator('#undo').click();assert objects()==initial
        page.locator('#redo').click();assert objects()==after
        tool('generalIntersection');page.mouse.click(*pos(circles[0],math.pi*.5,True));page.keyboard.press('Escape');assert objects()==after
        tool('pointOnObject');page.mouse.click(*pos(circles[0],math.pi*.5,True));page.mouse.click(*pos(circles[0],math.pi/2,True))
        driver=next(o for o in objects() if o['type']=='pointOnObject');assert driver['refs']==[circles[0]],driver
        tool('select');before=objects();origin=pos(driver['id']);target=pos(circles[0],math.pi*.25,True)
        assert math.dist(origin,target)>50
        page.mouse.move(*origin);page.mouse.down();page.mouse.move(*target,steps=10);page.mouse.up()
        page.wait_for_timeout(150)
        assert math.dist(pos(driver['id']),target)<3
        moved=objects();assert moved!=before,(before,moved)
        assert abs(math.dist(pos(driver['id']),a)-radius)<1
        page.locator('#undo').click();assert objects()==before
        page.locator('#redo').click();assert objects()==moved
        assert not errors,errors
        print('PASS: planar analytic roots, canceled intersection, constrained circle drag, exact history')
    finally: browser.close()
