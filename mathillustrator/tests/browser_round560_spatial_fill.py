"""Real Chromium: planar fills, valid polygon completion and export."""
import json
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        page.set_default_timeout(8000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        def state(): return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']
        def objects(): return state().get('geometry',[])
        def tool(name): page.locator('#geometry3d-tool').select_option(name, force=True)
        def row(id): return page.locator(f'[data-spatial-id="{id}"]')
        def outline(id): return page.locator(f'[data-geometry3d-outline="{id}"]')
        page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
        b=page.locator('#drawing').bounding_box()
        x,y=b['x']+b['width']/2,b['y']+b['height']/2
        a,c,d,e=[(x+dx,y+dy) for dx,dy in [(-60,-50),(60,-50),(60,50),(-60,50)]]
        def click(p): page.mouse.click(*p)
        tool('triangle');before=state();click(a);page.mouse.move(*c)
        page.locator('[data-geometry3d-shape-preview]').first.wait_for(state='attached')
        assert state()==before
        page.keyboard.press('Escape');assert state()==before
        for p in (a,c,d): click(p)
        row('g4').wait_for();outline('g4').wait_for(state='attached')
        assert objects()[-1]['type']=='triangle'
        for name,coords in [('polygon',(a,c,d,e)),('plane',(a,c,d)),('circle',(a,c,d)),('sphere',(a,c))]:
            tool(name)
            for p in coords: click(p)
            if name=='polygon':
                page.mouse.move(*a)
                page.wait_for_function("document.querySelectorAll('[data-geometry3d-shape-preview]').length===4")
                assert page.locator('#geometry3d-finish').is_enabled()
                page.locator('#geometry3d-finish').click()
            assert objects()[-1]['type']==name,(name,objects())
            outline(objects()[-1]['id']).wait_for(state='attached')
        assert len(objects())==9,objects()
        for o in objects():
            if o['type'] in ('triangle','polygon','plane'):
                page.locator(f'[data-geometry3d-fill="{o["id"]}"]').wait_for(state='attached')
        assert page.locator('[data-geometry3d-fill]').count()==3
        before=state();page.locator('#undo').click();assert len(objects())==8
        page.locator('#redo').click();assert state()==before
        tool('select')
        # Select the triangle on an outline segment, not a vertex.
        page.mouse.click((a[0]+d[0])/2,(a[1]+d[1])/2)
        assert page.locator('[data-spatial-id].selected').count()==1
        before=state()
        with page.expect_download() as pending: page.locator('#save').click()
        saved=json.loads(pending.value.path().read_bytes());assert saved['scene3d']==before
        page.locator('#export-open').click()
        with page.expect_download() as pending: page.locator('#export-options button',has_text='SVG').click()
        svg=ET.fromstring(pending.value.path().read_bytes())
        assert sum('data-geometry3d-outline' in v.attrib for v in svg.iter())==5
        assert sum('data-geometry3d-fill' in v.attrib for v in svg.iter())==3
        assert state()==before
        page.locator('#new').click()
        page.locator('#open-file').set_input_files({'name':'shapes.json','mimeType':'application/json','buffer':json.dumps(saved).encode()})
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length===9")
        assert state()==before
        assert not errors,errors
        print('Round560 Chromium: polygon closure, planar fills, SVG and reopen verified')
    finally: browser.close()
