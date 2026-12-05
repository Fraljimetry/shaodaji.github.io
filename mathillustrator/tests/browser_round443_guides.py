"""Measure repeatable frame output and label performance in Chromium."""
import hashlib, json, os, statistics, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html
ROOT=Path(__file__).resolve().parents[1]
html=inline_html(legacy_search_expanded=False)
needle='initialise();\n</script>'
assert html.count(needle)==1
html=html.replace(needle,'''initialise();
window.guideProbe=()=>{
 const original={view:{...view},size:{...size},settings:{...doc.settings}};
 const check=(exporting)=>{const a=el('svg'),b=el('svg');drawBackground(a,true,exporting,true);guideCache=null;drawBackground(b,true,exporting,true);if(a.innerHTML!==b.innerHTML)throw Error('stale guides');if(exporting&&a.querySelector('[data-axis]'))throw Error('export hit target');};
 try {doc.settings.grid=true;doc.settings.showAxes=true;check(false);check(false);view.cx+=1.23;check(false);view.cy-=2.34;check(false);view.scale*=1.7;check(false);size.w+=30;size.h+=60;check(false);doc.settings.snapStep=2;check(false);doc.settings.grid=false;check(false);doc.settings.showAxes=false;check(false);doc.settings.grid=true;doc.settings.showAxes=true;check(true);check(false);return true;}finally{Object.assign(view,original.view);Object.assign(size,original.size);Object.assign(doc.settings,original.settings);render();}
};
window.labelProbe=()=>{const times=[];for(let i=0;i<9;i++){const t=performance.now();render();if(i>=2)times.push(performance.now()-t);}return {times,svg:document.querySelector('#drawing').innerHTML};};
</script>''')
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM') or None,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1440,'height':900})
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept())
    page.set_content(html,wait_until='load');page.wait_for_function('!!window.labelProbe')
    assert page.evaluate("guideProbe()")
    scenes=[]
    for name in ('geometry-demo','diagram-demo','analysis-demo'):
        scenes.append((name,json.loads((ROOT/'examples'/f'{name}.json').read_text())))
    for n in (0,100,1000):
        d=json.loads((ROOT/'examples/analysis-demo.json').read_text());style=d['objects'][0]['style']
        d['objects']=[dict(id=f'o{i+1}',name=f'P{i}',type='point',xy=[(i%40-20)*.22,(i//40-n/80)*.22],style=style,hidden=False,locked=False) for i in range(n)];d['nextId']=n+1
        scenes.append((f'points-{n}',d))
    for name,d in scenes:
        for mode in ('standard','avoid'):
            d['settings'].update(showLabels=True,labelPlacement=mode,grid=True,showAxes=True)
            page.locator('#open-file').set_input_files({'name':'scene.json','mimeType':'application/json','buffer':json.dumps(d).encode()})
            page.wait_for_function(f"document.querySelector('#object-count').textContent === '{len(d['objects'])}'")
            r=page.evaluate('labelProbe()');r2=page.evaluate('labelProbe()');assert r['svg']==r2['svg'],(name,mode)
            print(json.dumps(dict(scene=name,mode=mode,median_ms=statistics.median(r['times']+r2['times']),sha256=hashlib.sha256(r['svg'].encode()).hexdigest())),flush=True)
    assert not errors,errors
    browser.close()
