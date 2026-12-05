"""Chromium sustained redraw and post-GC JavaScript heap diagnostic."""
import os,json,statistics
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html
ROOT=Path(__file__).resolve().parents[1]
html=inline_html(legacy_search_expanded=False)
needle='initialise();\n</script>'
assert html.count(needle)==1
html=html.replace(needle,'''initialise();
window.sustainedProbe=async n=>{
 const times=[], frames=[], initial={...view};
 try{for(let i=0;i<n;i++){
 const begin=await new Promise(requestAnimationFrame);
 view.scale=initial.scale*(1+(i%2)*.05);view.cx=initial.cx+(i%2)*.1;
 const t=performance.now();render();times.push(performance.now()-t);frames.push(begin);
 }}finally{Object.assign(view,initial);render();}
 return {times,intervals:frames.slice(1).map((x,i)=>x-frames[i]),nodes:document.querySelector('#drawing').querySelectorAll('*').length};
};
</script>''')
def summary(a):
 return {'median':round(statistics.median(a),2),'p95':round(sorted(a)[int(.95*(len(a)-1))],2),'max':round(max(a),2)}
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM') or None,args=['--no-sandbox'])
 try:
  page=browser.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=3);errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept())
  page.set_content(html,wait_until='load');page.wait_for_function('!!window.sustainedProbe')
  cdp=page.context.new_cdp_session(page)
  def heap():
   cdp.send('HeapProfiler.collectGarbage');return cdp.send('Runtime.getHeapUsage')['usedSize']
  for n in (100,1000):
   d=json.loads((ROOT/'examples/analysis-demo.json').read_text());style=d['objects'][0]['style']
   d['objects']=[dict(id=f'o{i+1}',name=f'P{i}',type='point',xy=[(i%40-20)*.22,(i//40-n/80)*.22],style=style,hidden=False,locked=False) for i in range(n)];d['nextId']=n+1
   d['settings'].update(showLabels=True,labelPlacement='standard',grid=False,showAxes=False)
   page.locator('#open-file').set_input_files({'name':'scene.json','mimeType':'application/json','buffer':json.dumps(d).encode()});page.wait_for_function(f"document.querySelector('#object-count').textContent === '{n}'")
   page.evaluate('sustainedProbe(20)'); samples=[heap()]; nodes=[]
   for i in range(2):
    r=page.evaluate('sustainedProbe(30)');samples.append(heap());nodes.append(r['nodes']); print(json.dumps(dict(points=n,batch=i,redraw_ms=summary(r['times']),frame_interval_ms=summary(r['intervals']),heap_bytes=samples[-1],nodes=r['nodes'])),flush=True)
   assert len(set(nodes))==1,(n,nodes)
   print(json.dumps(dict(points=n,post_gc_heap_bytes=samples,delta=samples[-1]-samples[0])),flush=True)
  assert not errors,errors
 finally:browser.close()
