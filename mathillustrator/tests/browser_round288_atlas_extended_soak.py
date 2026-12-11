"""Round 288: bounded real Chromium atlas redraw and memory soak, no release-wide claim."""
import json, os, time, statistics
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html

MIN_SECONDS=float(os.environ.get("MI_ATLAS_MIN_SECONDS", "0"))
assert 0 <= MIN_SECONDS <= 1800
FIXTURE=Path(__file__).parent/'fixtures/mathillustrator_advanced_geometry_atlas.json'

def main():
    with sync_playwright() as pw:
        browser=pw.chromium.launch(headless=True,executable_path=os.environ.get('MATHILLUSTRATOR_CHROMIUM') or ('/usr/bin/chromium' if os.path.isfile('/usr/bin/chromium') else None),args=['--no-sandbox','--enable-precise-memory-info','--js-flags=--expose-gc'])
        try:
            page=browser.new_page(viewport={'width':1600,'height':960})
            errors=[];page.on('pageerror', lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept())
            t0=time.perf_counter()
            page.set_content(inline_html(expose_state=True,legacy_search_expanded=False))
            page.locator('#open-file').set_input_files(str(FIXTURE))
            page.wait_for_function('JSON.parse(window.__round36Snapshot()).objects.length === 136')
            page.locator('#fit').click()
            source=json.loads(FIXTURE.read_text())
            assert len({o['type'] for o in source['objects']})==39
            ids={o['id'] for o in source['objects']}
            assert sum(len(o.get('refs',[])) for o in source['objects'])==212
            assert all(ref in ids for o in source['objects'] for ref in o.get('refs',[]))
            rendered=set(page.locator('#drawing [data-id]').evaluate_all('(els)=>els.map(e=>e.dataset.id)'))
            assert ids.issubset(rendered),('missing rendered IDs',sorted(ids-rendered))
            page.locator('#objects [data-slider="t"] .slider-play-toggle').click()
            snapshots=[];values=set();max_nodes=0
            cdp=page.context.new_cdp_session(page)
            session_start=time.monotonic()
            i=0
            while i < 400 or time.monotonic()-session_start < MIN_SECONDS:
                page.evaluate('(v)=>document.documentElement.dataset.theme=v','dark' if i%2 else 'light')
                if i%10==0:page.locator('#fit').click()
                if i%20==0:
                    cdp.send('HeapProfiler.collectGarbage')
                    snap=page.evaluate('''() => {
                      if(typeof gc==='function')gc();
                      const d=JSON.parse(window.__round36Snapshot());
                      return {objects:d.objects.length, refs:d.objects.map(o=>o.refs||[]),
                        heap:performance.memory?.usedJSHeapSize??null,slider:d.algebra.sliders[0].value,
                        nodes:document.querySelectorAll('#drawing [data-id]').length};
                    }''')
                    assert snap['objects']==136,(i,snap['objects'])
                    assert 136<=snap['nodes']<=500,(i,snap['nodes'])
                    snap['heap']=cdp.send('Runtime.getHeapUsage')['usedSize']
                    snap['elapsed']=round(time.monotonic()-session_start,2)
                    assert snap['refs']==[o.get('refs',[]) for o in source['objects']], (i,'dependency drift')
                    snapshots.append(snap)
                    print(json.dumps({'iteration':i,'elapsedSeconds':snap['elapsed'],'heap':snap['heap']}),flush=True)
                    values.add(round(snap['slider'],3));max_nodes=max(max_nodes,snap['nodes'])
                page.wait_for_timeout(15)
                i+=1
            page.locator('#objects [data-slider="t"] .slider-play-toggle').click()
            elapsed=time.monotonic()-session_start
            assert elapsed>=MIN_SECONDS,(elapsed,MIN_SECONDS)
            assert len(values)>=3,values
            assert not errors,errors
            heaps=[x['heap'] for x in snapshots]
            if all(h is not None for h in heaps):
                # Report samples, not a universal leak-free guarantee.
                warm=max(1,len(heaps)//5)
                growth=(statistics.median(heaps[-warm:])-statistics.median(heaps[:warm]))/1048576
                assert growth<=64, ('post-GC heap growth MiB',growth)
                print('HEAP_MB', [round(h/1048576,2) for h in heaps],flush=True)
                print('HEAP_MEDIAN_GROWTH_MIB',round(growth,2),flush=True)
            else: raise AssertionError('Missing heap evidence')
            print('ROUND288_ATLAS_SOAK_PASS',{'iterations':i,'active_seconds':round(elapsed,2),'minimum_seconds':MIN_SECONDS,'snapshots':len(snapshots),'slider_values':len(values),'max_nodes':max_nodes,'elapsed_seconds':round(time.perf_counter()-t0,2),'page_errors':len(errors)},flush=True)
        finally:browser.close()

if __name__=='__main__':main()
