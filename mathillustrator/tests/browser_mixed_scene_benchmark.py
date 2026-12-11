"""Actual browser import and installed-frame timing, not screen paint."""
import json, math, os, platform, statistics, time
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(30000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        base=json.loads(page.evaluate('window.__round36Snapshot()'))
        results=[]
        for n in (100,500,1000):
            doc=json.loads(json.dumps(base)); objs=[]
            for i in range(n//4):
                x=(i%16-7.5)*.12; y=(i//16-7.5)*.12
                a,b=f'a{i}',f'b{i}'
                objs.extend([{'id':a,'name':a,'type':'point','xyz':[x,y,0]}, {'id':b,'name':b,'type':'point','xyz':[x+.07,y+.07,.2]}, {'id':f'm{i}','name':f'm{i}','type':'midpoint','refs':[a,b]}, {'id':f's{i}','name':f's{i}','type':'segment','refs':[a,b]}])
            doc['scene3d']['geometry']=objs
            start=time.perf_counter()
            page.locator('#open-file').set_input_files({'name':f'mixed-{n}.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
            page.wait_for_function('(n)=>JSON.parse(window.__round36Snapshot()).scene3d.geometry.length===n',arg=n)
            page.wait_for_function('(n)=>document.querySelectorAll("[data-geometry3d-point]").length===n*3/4 && new Set([...document.querySelectorAll("[data-geometry3d-linear]")].map(e=>e.getAttribute("data-geometry3d-linear"))).size===n/4',arg=n)
            import_ms=(time.perf_counter()-start)*1000
            before=json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry']
            samples=page.evaluate('''async n=>{const out=[];for(let i=0;i<12;i++){const drawing=document.querySelector('#drawing'),old=drawing.firstElementChild,yaw=document.querySelector('#scene3d-yaw'),start=performance.now();await new Promise((resolve,reject)=>{const timer=setTimeout(()=>{observer.disconnect();reject(Error('frame timeout'));},20000);const observer=new MutationObserver(()=>{if(drawing.firstElementChild!==old){observer.disconnect();clearTimeout(timer);resolve();}});observer.observe(drawing,{childList:true});yaw.value=String(i%2?-38:32);yaw.dispatchEvent(new Event('change',{bubbles:true}));});if(drawing.querySelectorAll('[data-geometry3d-point]').length!==n*3/4||new Set([...drawing.querySelectorAll('[data-geometry3d-linear]')].map(e=>e.getAttribute('data-geometry3d-linear'))).size!==n/4)throw Error('missing geometry');out.push(performance.now()-start);}return out.slice(2);}''',n)
            after=json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry']
            assert before==after,'camera changed mathematical scene'
            assert [o['id'] for o in after]==[o['id'] for o in objs]
            assert all(a.get('refs')==b.get('refs') for a,b in zip(after,objs))
            results.append({'objects':n,'importMs':round(import_ms,2),'cameraSamplesMs':samples,'p50Ms':round(statistics.median(samples),2),'p95Ms':round(sorted(samples)[math.ceil(.95*len(samples))-1],2),'p99Ms':round(sorted(samples)[math.ceil(.99*len(samples))-1],2)})
            print(json.dumps(results[-1]),flush=True)
        # Verify the existing supported spatial capacity without increasing it.
        before_doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        oversized=json.loads(json.dumps(before_doc))
        oversized['scene3d']['geometry'].append({'id':'over_capacity','name':'over_capacity','type':'point','xyz':[0,0,0]})
        page.locator('#open-file').set_input_files({'name':'over-capacity.json','mimeType':'application/json','buffer':json.dumps(oversized).encode()})
        page.wait_for_function("document.querySelector('#toast').textContent.includes('Open failed')")
        assert json.loads(page.evaluate('window.__round36Snapshot()'))==before_doc,'capacity rejection changed document'
        print('SPATIAL_CAPACITY_ROLLBACK_PASS 1000 accepted, 1001 rejected',flush=True)
        assert not errors,errors
        print(json.dumps({'browser':browser.version,'platform':platform.platform(),'logicalCpus':os.cpu_count(),'viewport':[1440,900],'metric':'change dispatch to installed drawing child (not screen paint)','results':results,'passed':True}),flush=True)
    finally:browser.close()
