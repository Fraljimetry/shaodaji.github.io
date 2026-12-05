"""Real Chromium plot-cache benchmark; optional --baseline for Round 433 comparison."""
import hashlib
import json
import os
import statistics
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html

ROOT = Path(__file__).resolve().parents[1]
baseline = '--baseline' in sys.argv
limit = 32 if baseline else 128
html = inline_html(legacy_search_expanded=False)
needle = 'initialise();\n</script>'
assert html.count(needle) == 1
html = html.replace(needle, '''initialise();
window.cacheProbe=(clear,n)=>{
 if(clear)plotCache.clear();
 const before=plotCache.stats(), times=[];
 for(let i=0;i<n;i++){const t=performance.now();render();times.push(performance.now()-t);}
 const after=plotCache.stats();
 return {times,entries:after.entries,weight:after.weight,hits:after.hits-before.hits,misses:after.misses-before.misses,svg:document.querySelector('#drawing').innerHTML};
};
</script>''')
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('MATHILLUSTRATOR_CHROMIUM') or None, args=['--no-sandbox'])
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(html,wait_until='load')
        page.wait_for_function('!!window.cacheProbe')
        for n in (12,40,80,128,140):
            doc=json.loads((ROOT/'examples/analysis-demo.json').read_text())
            style=doc['objects'][0]['style']
            doc['objects']=[dict(id=f'o{i+1}',name=f'C{i}',type='implicit' if i%2 else 'function',expr=f'x^2+y^2={1+i/10}' if i%2 else f'sin({1+i/10}*x)',displayLabel=f'C{i}',style=style,hidden=False,locked=False) for i in range(n)]
            doc['nextId']=n+1
            doc['settings'].update(showLabels=True,labelPlacement='standard',grid=False,showAxes=False)
            page.locator('#open-file').set_input_files({'name':'scene.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
            page.wait_for_function(f"document.querySelector('#object-count').textContent === '{n}'")
            cold=page.evaluate('cacheProbe(true,1)')
            page.evaluate('cacheProbe(false,2)')
            warm=page.evaluate('cacheProbe(false,7)')
            assert cold['svg']==warm['svg'],f'cold/warm output differs: {n}'
            assert warm['entries']<=limit and warm['weight']<=12_000_000
            if n<=limit and cold['entries']==n:
                assert warm['misses']==0 and warm['hits']>=7*n
            if n>limit:
                assert warm['misses']>0
            print(json.dumps(dict(curves=n,cold_ms=cold['times'][0],warm_ms=statistics.median(warm['times']),entries=warm['entries'],weight=warm['weight'],hits=warm['hits'],misses=warm['misses'],svg_sha256=hashlib.sha256(warm['svg'].encode()).hexdigest())),flush=True)
        assert not errors,errors
    finally:
        browser.close()
