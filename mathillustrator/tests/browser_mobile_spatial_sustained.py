"""Bounded dense-scene camera stress: completed frames, geometry identity, heap diagnostic."""
import json
import statistics
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True, device_scale_factor=3)
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('dialog', lambda dialog: dialog.accept())
        page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
        page.locator('#right-collapse').tap()
        page.locator('#scene3d-enable').check()
        page.locator('#right-collapse').tap()
        doc = json.loads(page.evaluate('window.__round36Snapshot()'))
        n = 1000
        # Keep the entire dense scene inside the viewport at both tested yaw angles.
        doc["scene3d"]["options"]["zoom"] = 0.65
        doc['scene3d']['geometry'] = [dict(id=f'p{i}', type='point', xyz=[(i%10)/2,(i//10%10)/2,(i//100)/2], name=f'P{i}') for i in range(n)]
        page.locator('#open-file').set_input_files({'name':'dense.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.wait_for_function(f"document.querySelectorAll('[data-geometry3d-point]').length==={n}")
        cdp = page.context.new_cdp_session(page)
        def heap():
            cdp.send('HeapProfiler.collectGarbage')
            return cdp.send('Runtime.getHeapUsage')['usedSize']
        def probe(count):
            return page.evaluate('''async ({count,n})=>{
                const drawing=document.querySelector('#drawing'),yaw=document.querySelector('#scene3d-yaw'),times=[];
                const row=document.querySelector('[data-spatial-id]');
                for(let i=0;i<count;i++){
                    const old=drawing.firstElementChild,start=performance.now();
                    await new Promise((resolve,reject)=>{
                        const timer=setTimeout(()=>{observer.disconnect();reject(Error('frame timeout'));},5000);
                        const observer=new MutationObserver(()=>{if(drawing.firstElementChild!==old){observer.disconnect();clearTimeout(timer);resolve();}});
                        observer.observe(drawing,{childList:true});
                        yaw.value=String(i%2?-38:32);yaw.dispatchEvent(new Event('change',{bubbles:true}));
                    });
                    if(drawing.querySelectorAll('[data-geometry3d-point]').length!==n||drawing.querySelectorAll('[data-geometry3d-label]').length!==n)throw Error('missing geometry or labels: '+drawing.querySelectorAll('[data-geometry3d-point]').length+'/'+drawing.querySelectorAll('[data-geometry3d-label]').length);
                    if(row!==document.querySelector('[data-spatial-id]'))throw Error('unexpected list replacement');
                    times.push(performance.now()-start);
                }
                return {times,nodes:drawing.querySelectorAll('*').length};
            }''', {'count':count,'n':n})
        probe(10)
        heaps=[heap()]; nodes=[]
        for batch in range(3):
            result=probe(40); heaps.append(heap()); nodes.append(result['nodes'])
            times=sorted(result['times'])
            print(json.dumps(dict(batch=batch,median_ms=round(statistics.median(times),2),p95_ms=round(times[int(.95*(len(times)-1))],2),nodes=nodes[-1],heap_bytes=heaps[-1])),flush=True)
        assert len(set(nodes))==1,nodes
        assert json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry']==doc['scene3d']['geometry']
        assert not errors,errors
        doc['scene3d']['geometry'] = []
        page.locator('#open-file').set_input_files({'name':'empty.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.wait_for_function("document.querySelectorAll('[data-geometry3d-point],[data-geometry3d-label]').length===0")
        assert json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry']==[]
        assert not errors,errors
        print('Mobile spatial stress: 120 dense camera updates, stable node counts and geometry; post-GC heap bytes',heaps,'after scene removal',heap(),flush=True)
    finally:
        browser.close()
