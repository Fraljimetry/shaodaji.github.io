"""Unified sphere construction through existing toolbar, with atomic history."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import launch_portable_browser
from browser_round45_3d_trash_storage import html
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(8000)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        answers=iter(['3']);page.on('dialog',lambda d:d.accept(next(answers)) if d.type=='prompt' else d.accept())
        hook='window.__round36Snapshot=()=>JSON.stringify(doc);'
        page.set_content(html({}).replace(hook,hook+'window.__rfReady=()=>!frame&&!sceneRenderPending&&spatialFrameCurrent();'),wait_until='load')
        page.wait_for_function('typeof window.__rfReady === "function"');page.locator('#scene3d-enable').check();assert not errors,errors;assert page.evaluate("typeof document.querySelector('#unified-algebra-form').onsubmit === 'function'"),errors
        state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        ready=lambda:page.wait_for_function('window.__rfReady()')
        ids=[]
        for name,p in zip('ABCD',[(0,0,0),(2,0,0),(0,2,0),(0,0,2)]):
            field=page.locator('#unified-algebra-input');field.fill(f'{name}=({p[0]},{p[1]},{p[2]})');field.press('Enter');ready()
            ids.append(state()['scene3d']['geometry'][-1]['id'])
        assert page.locator('[data-spatial-tool="circumsphere"]').count()==0
        page.locator('[data-spatial-tool="sphere"]').click();ready()
        def click(i):
            b=page.locator(f'[data-geometry3d-point="{ids[i-1]}"]').bounding_box();page.mouse.click(b['x']+b['width']/2,b['y']+b['height']/2);ready()
        click(1);page.locator('#geometry3d-finish').click();ready()
        for i in [2,3,4]:click(i)
        actual=state()['scene3d']['geometry'][-1];assert actual['type']=='circumsphere' and actual['refs']==ids,actual
        page.locator('#undo').click();ready();assert len(state()['scene3d']['geometry'])==4
        page.locator('#redo').click();ready();assert state()['scene3d']['geometry'][-1]==actual
        assert not errors,errors
        print('Unified circumsphere: four existing points, undo and redo verified')
    finally:browser.close()
