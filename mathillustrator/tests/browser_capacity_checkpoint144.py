"""Maximum supported mixed spatial scene with five live slider animations."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(30000)
        errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
        page.on("dialog",lambda d:d.accept())
        page.set_content(inline_html(expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        snap=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        for i in range(5):
            field=page.locator('#unified-algebra-input');field.fill(f'k{i}=Slider(0,2,0.01,0.5,0.5,oscillatory)');field.press('Enter')
        doc=snap(); assert len(doc['algebra']['sliders'])==5
        geometry=[]
        for i in range(250):
            x=(i%16-7.5)*.12;y=(i//16-7.5)*.12;a=f'a{i}';b=f'b{i}'
            geometry.extend([{'id':a,'name':a,'type':'point','xyzExpr':[str(x),str(y),f'k{i%5}/10']},{'id':b,'name':b,'type':'point','xyz':[x+.07,y+.07,.5]},{'id':f'm{i}','name':f'm{i}','type':'midpoint','refs':[a,b]},{'id':f's{i}','name':f's{i}','type':'segment','refs':[a,b]}])
        doc['scene3d']['geometry']=geometry
        page.locator('#open-file').set_input_files({'name':'capacity.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.wait_for_function('JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length===1000')
        count="document.querySelectorAll('#drawing [data-geometry3d-point]').length===750 && new Set([...document.querySelectorAll('#drawing [data-geometry3d-linear]')].map(e=>e.getAttribute('data-geometry3d-linear'))).size===250"
        page.wait_for_function(count)
        before=snap(); initial={s['name']:s['value'] for s in before['algebra']['sliders']}
        for i in range(5):page.locator(f'#objects-3d [data-slider="k{i}"] .slider-play-toggle').click()
        page.wait_for_function('(initial)=>JSON.parse(window.__round36Snapshot()).algebra.sliders.every(s=>s.value!==initial[s.name])',arg=initial)
        assert page.locator('#objects-3d .slider-play-toggle[aria-label^="Pause slider"]').count()==5
        page.wait_for_function(count)
        assert snap()['scene3d']['geometry']==before['scene3d']['geometry']
        for i in range(5):page.locator(f'#objects-3d [data-slider="k{i}"] .slider-play-toggle').click()
        stopped=snap();page.wait_for_timeout(250);assert snap()['algebra']==stopped['algebra'];page.wait_for_function(count)
        page.locator('#undo').click();assert {s['name']:s['value'] for s in snap()['algebra']['sliders']}==initial;page.wait_for_function(count)
        page.locator('#redo').click();assert snap()['algebra']==stopped['algebra'];page.wait_for_function(count)
        assert snap()['scene3d']['geometry']==before['scene3d']['geometry'];assert not errors,errors
        print('CAPACITY_CHROMIUM_PASS: 1000 objects, five active sliders, 750 rendered points, 250 segments, exact undo/redo')
    finally:browser.close()
