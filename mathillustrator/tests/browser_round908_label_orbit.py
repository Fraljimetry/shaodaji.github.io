"""Depth changes must not reverse collision placement priority."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        doc['settings']['labelPlacement']='avoid'
        scene=doc['scene3d'];scene['options'].update(yaw=0,pitch=0,projection='orthographic',fixRegion=True,fixedBounds=dict(xMin=-4,xMax=4,yMin=-4,yMax=4,zMin=-4,zMax=4))
        scene['geometry']=[dict(id=k,type='point',name=k.upper(),xyz=[0,y,0],pointLabel='Same label',pointLabelMode='plain') for k,y in [('a',-.2),('b',.2)]]
        def load():
            page.locator('#open-file').set_input_files(dict(name='orbit.json',mimeType='application/json',buffer=json.dumps(doc).encode()))
            page.wait_for_function('(yaw)=>JSON.parse(window.__round36Snapshot()).scene3d.options.yaw===yaw',arg=scene['options']['yaw'])
            page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
        def positions():
            return [[float(page.locator(f'[data-geometry3d-label="{k}"]').get_attribute(axis)) for axis in ('x','y')] for k in ('a','b')]
        load(); first=positions();assert first[0]!=first[1]
        scene['options']['yaw']=180;load();second=positions()
        assert all(abs(x-y)<1e-6 for a,b in zip(first,second) for x,y in zip(a,b)),(first,second)
        scene['geometry'][0]['xyz']=[100,0,0];load()
        page.locator('[data-geometry3d-label="a"]').wait_for(state='detached')
        scene['geometry'][0]['xyz']=[0,-.2,0];load()
        page.locator('[data-geometry3d-label="a"]').wait_for(state='attached')
        print('PASS: stable collision priority across reversed depth and offscreen visibility recovery')
    finally:browser.close()
