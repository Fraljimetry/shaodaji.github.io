"""Spatial navigation, hover and independent label visibility in real browser."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.set_default_timeout(10000)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('dialog', lambda d: d.accept())
        page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
        state = lambda: json.loads(page.evaluate('window.__round36Snapshot()'))
        def check(id, value):
            page.locator('#'+id).evaluate('(n,v)=>{n.checked=v;n.dispatchEvent(new Event("change",{bubbles:true}));}', value)
        assert not page.locator('#scene3d-cube').is_visible()
        rects = [page.locator('#'+id).bounding_box() for id in ['grid','axes','show-labels']]
        assert all(rects), rects
        a,b,c = rects
        assert max(r['y'] for r in rects)-min(r['y'] for r in rects)<3 and a['x']<b['x']<c['x'], rects
        page.locator('#command').fill('P=(0,0)')
        page.locator('#command').press('Enter')
        page.locator('.point-display-label').wait_for(state='attached')
        check('show-labels', False)
        page.locator('.point-display-label').wait_for(state='detached')
        assert state()['settings']['showLabels'] is False
        check('scene3d-enable', True)
        assert page.locator('#show-labels').is_checked()
        assert page.locator('#auto-pan').is_visible() and page.locator('#selection-preview').is_visible()
        assert not page.locator('#auto-pan').is_checked()
        assert 'Auto Camera / Move' in page.locator('label:has(#auto-pan)').inner_text()
        rects = [page.locator('#'+id).bounding_box() for id in ['grid','axes','show-labels','scene3d-cube']]
        assert all(rects), rects
        a,b,c,d = rects
        assert max(r['y'] for r in rects)-min(r['y'] for r in rects)<3 and a['x']<b['x']<c['x']<d['x'], rects
        def assert_spatial_rows():
            for ids in [['grid','axes','show-labels','scene3d-cube'], ['scene3d-mesh','fast-3d-orbit','scene3d-fix-region']]:
                rects = [page.locator('#'+id).bounding_box() for id in ids]
                assert all(rects), (ids,rects)
                assert max(r['y'] for r in rects)-min(r['y'] for r in rects)<3, (ids,rects)
                assert all(a['x']<b['x'] for a,b in zip(rects,rects[1:])), (ids,rects)
                gaps = [b['x']-a['x'] for a,b in zip(rects,rects[1:])]
                assert max(gaps)-min(gaps)<2, (ids,rects)
                if ids[0]=='scene3d-mesh':
                    assert page.locator('label:has(#fast-3d-orbit)').inner_text().strip() in ('Fast orbit','快速旋转')
                assert page.locator(','.join('label:has(#'+id+')' for id in ids)).evaluate_all('els=>els.every(e=>e.scrollWidth<=e.clientWidth+1)'), ids
        assert_spatial_rows()
        doc = state()
        doc['scene3d']['geometry'] = [{'id':'a','type':'point','xyz':[0,0,0],'name':'A'}]
        page.locator('#open-file').set_input_files({'name':'show.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        point = page.locator('[data-geometry3d-point="a"]')
        point.wait_for(state='attached')
        page.locator('[data-geometry3d-label="a"]').wait_for(state='attached')
        check('show-labels', False)
        page.locator('[data-geometry3d-label="a"]').wait_for(state='detached')
        assert point.count() == 1
        check('show-labels', True)
        page.locator('[data-geometry3d-label="a"]').wait_for(state='attached')
        page.locator('#geometry3d-tool').evaluate('(n)=>{n.value="select";n.dispatchEvent(new Event("change"));}')
        point.wait_for(state='visible');box=point.bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
        page.mouse.move(x,y)
        page.locator('[data-geometry3d-point="a"].pick-preview').wait_for(state='attached')
        check('selection-preview', False)
        assert page.locator('#drawing .pick-preview').count()==0
        page.mouse.move(x+15,y);page.mouse.move(x,y)
        assert page.locator('#drawing .pick-preview').count()==0
        check('selection-preview', True)
        check('auto-pan', True)
        def create_point(dx, dy):
            page.locator('#geometry3d-tool').evaluate('(n)=>{n.value="point";n.dispatchEvent(new Event("change"));}')
            page.mouse.click(x+dx,y+dy)
        create_point(45,35)
        page.wait_for_function('JSON.parse(window.__round36Snapshot()).scene3d.geometry.length===2')
        assert page.locator('#geometry3d-tool').input_value()=='select'
        check('auto-pan', False)
        create_point(-45,35)
        page.wait_for_function('JSON.parse(window.__round36Snapshot()).scene3d.geometry.length===3')
        assert page.locator('#geometry3d-tool').input_value()=='point'
        check('scene3d-enable', False)
        assert not page.locator('#show-labels').is_checked()
        assert page.locator('#auto-pan').is_checked() # 2D setting unaffected
        check('show-labels', True)
        page.locator('.point-display-label').wait_for(state='attached')
        assert state()['scene3d']['options']['showLabels'] is True
        # Real checkbox clicks must pin the tools panel to its new bottom in both modes.
        for viewport in [{'width':1440,'height':900},{'width':390,'height':844}]:
            page.set_viewport_size(viewport)
            if viewport['width'] < 700 and not page.locator('#scene3d-enable').is_visible():
                page.locator('#right-collapse').click()
            for expected in [True,False,True,False]:
                page.locator('#scene3d-enable').click()
                assert page.locator('#scene3d-enable').is_checked() == expected
                page.wait_for_function("""()=>{
                    const p=document.getElementById('panel-sections'),outer=p.closest('.rightpanel');
                    return [p,outer].every(e=>Math.abs(e.scrollHeight-e.clientHeight-e.scrollTop)<=2);
                }""")
                if expected:
                    for lang in ('en','zh'):
                        page.locator('#ui-language').select_option(lang)
                        assert_spatial_rows()
                    page.locator('#ui-language').select_option('en')
        assert not errors,errors
        print('Show/navigation browser regression completed')
    finally:
        browser.close()
