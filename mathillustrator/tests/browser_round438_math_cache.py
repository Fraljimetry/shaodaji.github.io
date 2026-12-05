"""Bundled MathJax benchmark; optional argument is previous project root."""
import base64, json, os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html
ROOT = Path(__file__).resolve().parents[1]
def module_url(root):
    return 'data:text/javascript;base64,' + base64.b64encode((root/'src/math_labels.mjs').read_bytes()).decode()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM','/usr/bin/chromium'), args=['--no-sandbox'])
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        page.set_content(inline_html(legacy_search_expanded=False),wait_until='load')
        page.wait_for_function("typeof MathJax?.tex2svg==='function'")
        urls=[module_url(ROOT)]
        if len(sys.argv)>1: urls.insert(0,module_url(Path(sys.argv[1])))
        result=page.evaluate(r'''async urls=>{
          const modules=await Promise.all(urls.map(u=>import(u)));
          const sources=['\\frac{A_1}{B_2}','\\sqrt{x^2+y^2}','\\int_0^1 x^2\\,dx','\\sum_{k=1}^{n} k^2','\\alpha+\\beta','\\begin{matrix}a&b\\\\c&d\\end{matrix}'];
          function normal(svg){
            const ids=new Map([...svg.querySelectorAll('[id]')].map((e,i)=>[e.id,'glyph'+i]));
            for(const e of [svg,...svg.querySelectorAll('*')])for(const a of [...e.attributes]){
              let v=a.value;
              if(a.name==='id'&&ids.has(v))v=ids.get(v);
              else if((a.name==='href'||a.name==='xlink:href')&&v.startsWith('#')&&ids.has(v.slice(1)))v='#'+ids.get(v.slice(1));
              else v=v.replace(/url\(#([^)]+)\)/g,(m,id)=>ids.has(id)?`url(#${ids.get(id)})`:m);
              if(v!==a.value)e.setAttributeNS(a.namespaceURI,a.name,v);
            }
            return svg.outerHTML;
          }
          const outputs=modules.map(m=>sources.map(s=>({metrics:m.mathMetrics(s,19),svg:normal(m.renderLatexSvg(s,123,456,19,{anchor:'middle',vertical:'middle',opacity:.7}))})));
          if(outputs.length>1&&JSON.stringify(outputs[0])!==JSON.stringify(outputs[1]))throw Error('Math SVG or metrics changed');
          for(const m of modules){
            const ids=new Set();
            for(let i=0;i<40;i++){
              const svg=m.renderLatexSvg(sources[i%sources.length],i,i);
              const local=new Set([...svg.querySelectorAll('[id]')].map(e=>e.id));
              for(const id of local){if(ids.has(id))throw Error('Duplicate glyph ID');ids.add(id);}
              for(const e of svg.querySelectorAll('use')){
                const href=e.getAttribute('href')||e.getAttribute('xlink:href');
                if(href?.startsWith('#')&&!local.has(href.slice(1)))throw Error('Broken local glyph reference');
              }
            }
          }
          const times=modules.map(()=>[]);
          for(let rep=0;rep<9;rep++)for(const i of (rep%2?modules.map((_,i)=>i).reverse():modules.map((_,i)=>i))){
            const m=modules[i],start=performance.now();
            for(let j=0;j<500;j++)m.renderLatexSvg(sources[j%sources.length],j,j,19);
            const elapsed=performance.now()-start;
            if(rep>=2)times[i].push(elapsed);
          }
          return {equivalent:outputs.length>1?sources.length:null,uniqueIdAndReferenceChecks:modules.length*40,medianMs:times.map(t=>t.sort((a,b)=>a-b)[3]),samples:times};
        }''',urls)
        print(json.dumps(result,indent=2),flush=True)
    finally:
        browser.close()
