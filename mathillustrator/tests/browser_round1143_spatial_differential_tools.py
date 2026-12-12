"""Graphical plot derivatives through the native toolbar and history."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(10000)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.on("dialog",lambda d:d.accept())
        html=inline_html(legacy_search_expanded=False,expose_state=True)
        hook='window.__round36Snapshot=()=>JSON.stringify(doc);'
        html=html.replace(hook,hook+'''window.__rfReady=()=>!frame&&!sceneRenderPending&&spatialFrameCurrent();''')
        page.set_content(html,wait_until='load')
        page.locator('#scene3d-enable').check()
        state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        ready=lambda:page.wait_for_function('window.__rfReady()')
        def addplot(mode,expressions):
            page.locator('#plot-mode').select_option(mode)
            for sel,value in zip(('#command','#command-y','#command-z'),expressions):page.locator(sel).fill(value)
            page.locator('#command').press('Enter');ready()
            return state()['scene3d']['plots'][-1]['id']
        c=addplot('parametricCurve3d',['t','0','0'])
        f=addplot('surface3d',['x+y'])
        d=state();d['scene3d']['plots'][1]['hidden']=True
        d['scene3d']['geometry']=[{'id':'curvePoint','name':'P','type':'pointOnPlot','plotId':c,'parameters':[1]},{'id':'surfacePoint','name':'Q','type':'pointOnPlot','plotId':f,'parameters':[-1,-1]}]
        page.locator('#open-file').set_input_files({'name':'check.json','mimeType':'application/json','buffer':json.dumps(d).encode()})
        page.wait_for_function("(JSON.parse(window.__round36Snapshot()).scene3d.geometry??[]).length===2");ready()
        assert len(state()['scene3d']['geometry'])==2,state()['scene3d']['geometry']
        for mode,point in [('plotTangent','curvePoint'),('plotNormal','surfacePoint'),('plotTangentPlane','surfacePoint')]:
            tool={"plotNormal":"normalPlane","plotTangentPlane":"tangentPlane"}.get(mode,mode)
            btn=page.locator(f'[data-spatial-tool="{tool}"]');btn.click();ready()
            if mode=='plotTangent':assert btn.locator('svg circle').first.get_attribute('r')=='2.8'
            loc=page.locator(f'[data-geometry3d-point="{point}"]');loc.wait_for(state='attached')
            b=loc.bounding_box();page.mouse.click(b['x']+b['width']/2,b['y']+b['height']/2);ready()
            if tool!=mode:page.locator('#geometry3d-finish').click();ready()
            actual=state()['scene3d']['geometry'][-1];assert actual['type']==mode and actual['refs']==[point],actual
            page.locator('#undo').click();ready();assert not any(o['type']==mode for o in state()['scene3d']['geometry'])
            page.locator('#redo').click();ready();assert state()['scene3d']['geometry'][-1]==actual
        assert not errors,errors
        print('Three spatial graphical derivatives, canonical glyph points and undo/redo verified',flush=True)
    finally:browser.close()
