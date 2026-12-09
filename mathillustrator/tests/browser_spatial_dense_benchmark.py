"""Measure camera edit to installed SVG frame, with dense spatial scenes."""
import json, statistics, sys
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium
with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1280,'height':800})
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_default_timeout(8000)
        page.on('dialog',lambda d:d.accept())
        html=inline_html(legacy_search_expanded=False,expose_state=True)
        if '--previous-render-path' in sys.argv:
            new='exporting||hasPreview?resolveGeometry3D(objects):cachedSpatialResolution(objects)'
            assert html.count(new)==1
            html=html.replace(new,'resolveCommittedSpatial(objects)',1)
            new="update(()=>{doc.scene3d.options[key]=value;},{refreshList:!['yaw','pitch'].includes(key)});"
            assert html.count(new)==1
            html=html.replace(new,'update(()=>{doc.scene3d.options[key]=value;});',1)
        page.set_content(html,wait_until='load')
        page.locator('#scene3d-enable').check()
        print("Application loaded",flush=True)
        base=json.loads(page.evaluate('window.__round36Snapshot()'))
        for n in (100,500,1000):
            base['scene3d']['geometry']=[{'id':f'p{i}','type':'point','xyz':[(i%10)/2,(i//10%10)/2,(i//100)/2],'name':f'P{i}'} for i in range(n)]
            page.locator('#open-file').set_input_files({'name':'dense.json','mimeType':'application/json','buffer':json.dumps(base).encode()})
            page.wait_for_function(f"document.querySelectorAll('[data-geometry3d-point]').length==={n}")
            print(f"Imported {n} points",flush=True)
            samples=page.evaluate('''async n=>{const out=[];const row=document.querySelector('[data-spatial-id]');for(let i=0;i<10;i++){const old=document.querySelector('#drawing').firstElementChild;const yaw=document.querySelector('#scene3d-yaw');const start=performance.now();await new Promise((resolve,reject)=>{const timer=setTimeout(()=>{observer.disconnect();reject(Error("frame timeout: "+document.querySelector("#render-info").textContent+" / "+document.querySelector("#toast").textContent));},5000);const observer=new MutationObserver(()=>{if(document.querySelector('#drawing').firstElementChild!==old){observer.disconnect();clearTimeout(timer);resolve();}});observer.observe(document.querySelector('#drawing'),{childList:true});yaw.value=String(i%2?-38:32);yaw.dispatchEvent(new Event('change',{bubbles:true}));});if(document.querySelectorAll('[data-geometry3d-point]').length!==n||document.querySelectorAll('[data-geometry3d-label]').length!==n)throw Error('missing geometry');out.push(performance.now()-start);}return {times:out.slice(2),rowRetained:row===document.querySelector('[data-spatial-id]')};}''',n)
            assert samples['rowRetained']==('--previous-render-path' not in sys.argv),samples
            samples=samples['times']
            current=json.loads(page.evaluate('window.__round36Snapshot()'))
            assert [o['xyz'] for o in current['scene3d']['geometry']]==[o['xyz'] for o in base['scene3d']['geometry']]
            print(json.dumps({'points':n,'median_ms':round(statistics.median(samples),2),'samples_ms':samples}),flush=True)
        assert not errors,errors
    finally:browser.close()
