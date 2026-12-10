"""Chromium construction, derived line constraint, undo/redo."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(7000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        def objects(): return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d'].get('geometry',[])
        def tool(name): page.locator('#geometry3d-tool').select_option(name, force=True)
        def point(id):
            loc=page.locator(f'[data-geometry3d-point="{id}"]');loc.wait_for(state='attached')
            b=loc.bounding_box();return b['x']+b['width']/2,b['y']+b['height']/2
        b=page.locator('#drawing').bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
        tool('segment');page.mouse.click(x-70,y);page.mouse.click(x+70,y)
        tool('point');page.mouse.click(x,y-80)
        a,b=point('g1'),point('g2');p=point('g4');middle=tuple((u+v)/2 for u,v in zip(a,b))
        tool('parallelThrough');page.mouse.click(*p);before=objects();page.mouse.move(*middle)
        page.locator('[data-geometry3d-relation-preview]').first.wait_for(state='attached')
        assert objects()==before
        page.mouse.click(*middle)
        assert objects()[-1]['type']=='parallelThrough',objects()
        assert objects()[-1]['refs']==['g4','g3'],objects()
        tool('perpendicularFoot');page.mouse.click(*p);page.mouse.move(*middle)
        page.locator('circle[data-geometry3d-relation-preview]').wait_for(state='attached')
        page.mouse.click(*middle)
        assert objects()[-1]['type']=='perpendicularFoot',objects()
        line=page.locator('[data-geometry3d-linear="g5"]').first;line.wait_for(state='attached')
        pos=line.evaluate('el=>{const p=el.getPointAtLength(el.getTotalLength()*.35);const q=new DOMPoint(p.x,p.y).matrixTransform(el.getScreenCTM());return [q.x,q.y]}')
        tool('pointOnObject');page.mouse.click(*pos)
        assert objects()[-1]['type']=='pointOnObject' and objects()[-1]['refs']==['g5'],objects()
        before=objects();page.locator('#undo').click();assert len(objects())==len(before)-1
        page.locator('#redo').click();assert objects()==before
        assert not errors,errors
        tool('select');page.locator('[data-spatial-id="g3"]').click()
        length=page.locator('#properties [data-property-label="Length (units)"] input')
        assert length.get_attribute("readonly") is not None and float(length.input_value())>0
        assert not errors,errors
        print('Round601 Chromium: relation previews, constraints, undo/redo and read-only length verified')
    finally: browser.close()
