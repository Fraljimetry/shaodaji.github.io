"""Report geometry clearances, not automatic visual redesign decisions."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        results=page.evaluate('''()=>Array.from(document.querySelectorAll('#geometry3d-palette [data-spatial-tool]'),b=>{
          const s=b.querySelector('svg'), dots=[...s.querySelectorAll('circle[fill="currentColor"]')], paths=[...s.querySelectorAll('path,ellipse,circle:not([fill="currentColor"]),line,polyline,polygon')];
          const clearance=[], overlaps=[];
          for(let i=0;i<dots.length;i++){
            const p=dots[i],x=+p.getAttribute('cx'),y=+p.getAttribute('cy');
            for(let j=i+1;j<dots.length;j++) { const d=Math.hypot(x-+dots[j].getAttribute('cx'),y-+dots[j].getAttribute('cy'));if(d<6.6)overlaps.push([i,j,+d.toFixed(3)]); }
            for(let j=0;j<paths.length;j++) {const q=paths[j],len=q.getTotalLength(), m=q.getCTM(), inv=s.getCTM().inverse(), t=inv.multiply(m); let d=Infinity;
              for(let k=0;k<=Math.ceil(len/.05);k++){const z=q.getPointAtLength(Math.min(len,k*.05)).matrixTransform(t); d=Math.min(d,Math.hypot(z.x-x,z.y-y));} if(d<4.65)clearance.push([i,j,+d.toFixed(3)]); }
          }
          const v=s.viewBox.baseVal, clips=[];for(const q of [...dots,...paths]){const bb=q.getBBox(),t=s.getCTM().inverse().multiply(q.getCTM()), sw=parseFloat(getComputedStyle(q).strokeWidth)/2;const pad=getComputedStyle(q).stroke==='none'?0:sw; const corners=[[bb.x,bb.y],[bb.x+bb.width,bb.y],[bb.x,bb.y+bb.height],[bb.x+bb.width,bb.y+bb.height]].map(([x,y])=>new DOMPoint(x,y).matrixTransform(t));if(corners.some(p=>p.x-pad<v.x-.001||p.y-pad<v.y-.001||p.x+pad>v.x+v.width+.001||p.y+pad>v.y+v.height+.001))clips.push(q.tagName);}
          return {tool:b.dataset.spatialTool, size:[getComputedStyle(s).width,getComputedStyle(s).height],viewBox:s.getAttribute('viewBox'),overlaps,clearance,clips};
        })''')
        assert len(results)==45
        assert all(r['size']==['27px','27px'] and r['viewBox']=='-1.5 -1.5 27 27' for r in results)
        print(json.dumps(results,indent=2))
    finally:browser.close()
