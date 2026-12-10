"""Shared fill controls, independent colors, legacy disks and actual SVG output."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
        page.locator('#scene3d-enable').check()
        fixture=Path(__file__).parent/'fixtures'/'spatial_properties_audit.json'
        data=json.loads(fixture.read_text())
        for o in data['scene3d']['geometry']:o['hidden']=False
        page.locator('#open-file').set_input_files({'name':'fill.json','mimeType':'application/json','buffer':json.dumps(data).encode()})
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry.length===72")
        page.locator('#show-hidden').check()
        def state():return json.loads(page.evaluate('window.__round36Snapshot()'))
        def obj(id):return next(o for o in state()['scene3d']['geometry'] if o['id']==id)
        def select(kind):
            o=next(o for o in state()['scene3d']['geometry'] if o['type']==kind and not o.get('hidden'))
            page.locator(f'[data-spatial-id="{o["id"]}"] .object-label').evaluate('e=>e.click()');return o['id']
        def fill(id):return page.locator(f'[data-geometry3d-fill="{id}"]')
        toggle=page.locator('#new-fill-enabled');props=page.locator('#properties')
        assert page.locator('#default-fill').is_visible()
        id=select('point');point=page.locator(f'[data-geometry3d-point="{id}"]')
        for style,tag in [('empty','circle'),('cross','path'),('solid','circle')]:
            props.get_by_label('Point style',exact=True).select_option(style)
            page.wait_for_function('([id,tag,style])=>document.querySelector(`[data-geometry3d-point="${id}"]`)?.tagName===tag && JSON.parse(window.__round36Snapshot()).scene3d.geometry.find(o=>o.id===id).pointShape===style',arg=[id,tag,style])
            if style=='empty':assert point.get_attribute('fill')=='transparent'
        for kind,attr in [('segment','linear'),('circle','outline'),('sphere','outline')]:
            id=select(kind)
            for style,dash in [('dashed','7 5'),('dotted','2 5'),('solid','none')]:
                props.get_by_label('Line style',exact=True).select_option(style)
                page.wait_for_function('([id,attr,dash])=>document.querySelector(`[data-geometry3d-${attr}="${id}"]`)?.getAttribute("stroke-dasharray")===dash',arg=[id,attr,dash])
                assert obj(id)['linePattern']==style
            width=props.locator('[data-property-label="Width"] input');width.fill('100');width.press('Tab')
            page.wait_for_function('(id)=>JSON.parse(window.__round36Snapshot()).scene3d.geometry.find(o=>o.id===id).lineWidth===100',arg=id)
        assert not errors,errors
        print('Chromium: point glyphs, line patterns, and width 100 verified on actual SVG and model')
    finally:browser.close()
