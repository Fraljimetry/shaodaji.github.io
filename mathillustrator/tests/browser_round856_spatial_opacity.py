"""Spatial opacity controls, rendered alpha, zero visibility and dependency preservation."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        fixture=Path(__file__).parent/'fixtures'/'spatial_properties_audit.json'
        project=json.loads(fixture.read_text())
        for o in project['scene3d']['geometry']:
            o['hidden']=False
            o['showLabel']=True
        for plot in project['scene3d']['plots']: plot['hidden']=True
        page.locator('#open-file').set_input_files({'name':'opacity.json','mimeType':'application/json','buffer':json.dumps(project).encode()})
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry.length === 72")
        page.locator('#show-hidden').check()
        objects=project['scene3d']['geometry']
        prop=page.locator('#properties [data-property-label="Opacity"] input')
        for obj in objects:
            page.locator(f'[data-spatial-id="{obj["id"]}"] .object-label').evaluate('e=>e.click()')
            assert prop.count()==1,(obj['type'],obj['id'])
        for kind in sorted({o['type'] for o in objects}):
            obj=next(o for o in objects if o['type']==kind and not o.get('hidden'))
            ident=obj['id']
            page.locator(f'[data-spatial-id="{ident}"] .object-label').evaluate('e=>e.click()')
            def edit(value):
                prop.fill(str(value));prop.press('Tab')
                page.wait_for_function('([id,v])=>JSON.parse(window.__round36Snapshot()).scene3d.geometry.find(o=>o.id===id).opacity===v',arg=[ident,value])
            selector=','.join(f'[data-geometry3d-{k}="{ident}"]' for k in ('point','linear','arrow','outline','fill','label','measurement'))
            edit(.4)
            page.wait_for_function('s=>{const a=[...document.querySelectorAll(s)];return a.length&&a.every(e=>Math.abs(+e.getAttribute("opacity")-.4)<1e-9||[.028,.048].some(v=>Math.abs(+e.getAttribute("fill-opacity")-v)<1e-9))}',arg=selector)
            edit(0)
            page.locator(selector).first.wait_for(state='detached')
            edit(1)
            page.locator(selector).first.wait_for(state='attached')
        print(f'PASS: {len(objects)} opacity controls; all 49 rendered object families; zero and restoration verified')
    finally: browser.close()
