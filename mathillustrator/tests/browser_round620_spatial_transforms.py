"""Interactive measurement and point transformation regression in isolated Chromium."""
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
        tool('arrow');page.mouse.click(x-65,y);page.mouse.click(x+65,y)
        tool('point');page.mouse.click(x,y-75)
        a,b,c=point('g1'),point('g2'),point('g4')
        mid=tuple((u+v)/2 for u,v in zip(a,b))
        def construct(mode,positions,parameter=None):
            tool(mode)
            if parameter is not None: page.locator('#geometry3d-parameter').fill(parameter)
            before=objects()
            for pos in positions[:-1]: page.mouse.click(*pos)
            page.mouse.move(*positions[-1]);page.locator('[data-geometry3d-relation-preview]').first.wait_for(state='attached')
            assert objects()==before
            page.mouse.click(*positions[-1]);assert len(objects())==len(before)+1,objects()
            assert objects()[-1]['type']==mode,objects()
            return objects()[-1]['id']
        distance=construct('distanceMeasurement',[a,b]);angle=construct('angleMeasurement',[b,a,c])
        for id in (distance,angle): page.locator(f'text[data-geometry3d-measurement="{id}"]').wait_for(state='attached')
        construct('translatedPoint',[c,mid]);rot=construct('rotatedPoint',[c,mid],'pi/3')
        dil=construct('dilatedPoint',[c,a],'1/2')
        assert abs(objects()[-1]['transformParameter']-.5)<1e-12
        field=page.locator('#properties [data-property-label="Scale factor"] input');field.fill('2');field.press('Enter')
        assert objects()[-1]['transformParameter']==2,objects()
        before=objects();page.locator('#undo').click();assert objects()[-1]['transformParameter']==.5
        page.locator('#redo').click();assert objects()==before
        assert not errors,errors
        print('Round620 Chromium: distance, angle, translation, rotation, dilation, previews, parameter edit and undo/redo verified')
    finally: browser.close()
