"""Spatial triangle-center tool: graphical commit, preview, selection and history."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(7000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(e.stack))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        def objects(): return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d'].get('geometry',[])
        page.locator('[data-spatial-tool="triangleCenter"]').click()
        assert page.locator('#geometry3d-tool').input_value()=='triangleCenter'
        b=page.locator('#drawing').bounding_box()
        x,y=b['x']+b['width']/2,b['y']+b['height']/2
        a,c,d=[(x+dx,y+dy) for dx,dy in [(-60,-50),(60,-50),(60,50)]]
        before=objects()
        page.mouse.click(*a);page.mouse.click(*c);page.mouse.move(*d)
        page.wait_for_timeout(500);print("debug",errors,page.locator("#geometry3d-progress").inner_text(),page.locator("[data-geometry3d-draft]").count(),page.locator("#render-info").inner_text(),flush=True)
        page.locator('[data-geometry3d-center-preview]').wait_for(state='attached')
        assert objects()==before
        page.keyboard.press('Escape');assert objects()==before
        for p in (a,c,d):page.mouse.click(*p)
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length===4")
        assert objects()[-1]['type']=='triangleCenter' and objects()[-1]['centerKind']=='centroid'
        page.locator('[data-spatial-id="g4"]').click()
        center=page.locator('#properties [data-property-label="Center"] select')
        assert center.locator('option').count()==7
        center.select_option('incenter');assert objects()[-1]['centerKind']=='incenter'
        page.locator('#undo').click();assert objects()[-1]['centerKind']=='centroid'
        page.locator('#redo').click();assert objects()[-1]['centerKind']=='incenter'
        assert not errors,errors
        print('PASS: spatial triangle center preview, cancel, commit, seven center choices, undo/redo')
    finally:browser.close()
