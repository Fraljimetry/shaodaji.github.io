"""Verify stable viewport attributes and controls during real redraws and resize."""
import os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html
html=inline_html(legacy_search_expanded=False)
needle='initialise();\n</script>'
assert html.count(needle)==1
html=html.replace(needle,'''initialise();
window.layoutProbe=()=>{
 const svg=$('drawing'),finish=$('finish-construction');
 render();
 const observer=new MutationObserver(()=>{});
 observer.observe(svg,{attributes:true});observer.observe(finish,{attributes:true});
 const before=svg.outerHTML;
 for(let i=0;i<5;i++)render();
 const records=observer.takeRecords().map(x=>x.attributeName);observer.disconnect();
 return {records,stable:before===svg.outerHTML,width:svg.getAttribute('width'),height:svg.getAttribute('height')};
};
</script>''')
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM') or None,args=['--no-sandbox'])
 try:
  page=browser.new_page(viewport={'width':1440,'height':900});errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='load');page.wait_for_function('!!window.layoutProbe')
  a=page.evaluate('layoutProbe()');print(a,flush=True)
  assert a['stable'] and not a['records'],a
  page.set_viewport_size({'width':390,'height':844})
  page.wait_for_function(f"document.querySelector('#drawing').getAttribute('width') !== '{a['width']}'")
  b=page.evaluate('layoutProbe()');print(b,flush=True)
  assert b['stable'] and not b['records'] and b['width']!=a['width'],b
  assert not errors,errors
 finally:browser.close()
