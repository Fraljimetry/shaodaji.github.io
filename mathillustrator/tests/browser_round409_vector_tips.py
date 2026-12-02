"""Regression: straight and transformed vector tip/shaft attachment in Chromium."""
import json, os, math
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, download
ROOT=Path(__file__).resolve().parents[1]
base=json.loads((ROOT/'examples/geometry-demo.json').read_text())
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 try:
  page=browser.new_page(viewport={'width':1450,'height':900},accept_downloads=True)
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept())
  page.set_content(inline_html(),wait_until='load')
  count=0
  for width in [1,2,8]:
   for pattern in ['solid','dashed','dotted']:
    for length in [.15,3]:
     d=json.loads(json.dumps(base));style={'stroke':'#2459ac','fill':'#ffffff','width':width,'opacity':.5,'linePattern':pattern}
     def obj(i,name,kind,**kw):return dict(id=f'o{i}',name=name,type=kind,style={k:v for k,v in style.items() if kind!='point' or k!='linePattern'},hidden=False,locked=False,**kw)
     d['objects']=[obj(1,'A','point',xy=[-2,-1]),obj(2,'B','point',xy=[-2+length,-.8]),obj(3,'C','point',xy=[-2,1]),obj(4,'V','arrow',refs=['o1','o2']),obj(5,'T','transformCopy',refs=['o4','o1','o3'],transform='translate')];d['nextId']=6
     page.locator('#open-file').set_input_files({'name':'vectors.json','mimeType':'application/json','buffer':json.dumps(d).encode()})
     page.wait_for_timeout(150)
     print(width,pattern,length,page.locator("#toast").count(),page.locator(".toast").all_text_contents(),flush=True)
     page.evaluate('''() => {for(const id of ['o4','o5']){const g=document.querySelector(`#drawing g[data-id="${id}"]`);if(!g)throw Error('Missing '+id);const p=g.querySelector('path'),h=g.querySelector('polygon.arrowhead'),pts=h.points;const tip=pts.getItem(0),a=pts.getItem(1),b=pts.getItem(2),base={x:(a.x+b.x)/2,y:(a.y+b.y)/2},end=p.getPointAtLength(p.getTotalLength());const near=(x,y)=>Math.abs(x-y)<.02;if(!near(end.x,base.x+.15*(tip.x-base.x))||!near(end.y,base.y+.15*(tip.y-base.y)))throw Error('Shaft not attached '+id);if(p.getAttribute('stroke-linecap')!=='butt'||h.getAttribute('stroke')!=='none'||g.getAttribute('opacity')!=='0.5')throw Error('Style mismatch '+id);if(p.hasAttribute('stroke-dasharray')){const [on,off]=p.getAttribute('stroke-dasharray').split(' ').map(Number),phase=((p.getTotalLength()+Number(p.getAttribute('stroke-dashoffset')))%(on+off)+(on+off))%(on+off);if(!(phase>0&&phase<on))throw Error('Dashed shaft gap '+id);}}const v=document.querySelector('#drawing g[data-id="o4"] polygon').points.getItem(0),point=document.querySelector('#drawing circle[data-id="o2"]');if(!point||Math.hypot(v.x-Number(point.getAttribute('cx')),v.y-Number(point.getAttribute('cy')))>.02)throw Error('Tip not at mathematical endpoint');}''')
     count+=2
  page.locator('#export-open').click();svg=download(page,'SVG').read_text();assert 'class="arrowhead"' in svg and 'stroke-linecap="butt"' in svg and '<marker' not in svg
  assert not errors,errors
  print(f'ROUND409_CHROMIUM_PASS: {count} vector cases plus SVG export')
 finally:browser.close()
