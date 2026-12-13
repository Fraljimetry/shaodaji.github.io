from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w,h in [(1440,900),(390,850),(320,600),(844,390)]:
  page=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce')
  page.route('http://mi.test/**',lambda route: route.fulfill(path=str(root/route.request.url.split('mi.test/',1)[1].split('?',1)[0])) if (root/route.request.url.split('mi.test/',1)[1].split('?',1)[0]).is_file() else route.abort())
  page.goto('http://mi.test/geometry-reference.html')
  for q,anchor in [('2d divide','planar-midpoint-tool'),('3d axialreflection','spatial-reflection-tool')]:
   page.locator('#ref-query').fill(q)
   page.locator('.ref-result-context').first.click()
   assert page.evaluate('location.hash')=='#'+anchor
   page.wait_for_function('''id=>{const e=document.getElementById(id);const r=e.getBoundingClientRect();const obstacles=[...document.querySelectorAll('.header,.ref-search')].filter(x=>getComputedStyle(x).position==='sticky');return r.top>=Math.max(0,...obstacles.map(x=>x.getBoundingClientRect().bottom))-1 && r.top<innerHeight}''',arg=anchor,timeout=3000)
   page.reload()
   page.wait_for_function('''id=>{const r=document.getElementById(id).getBoundingClientRect();return r.top>=0 && r.top<innerHeight}''',arg=anchor,timeout=3000)
   print('PASS',w,h,anchor,flush=True)
  page.close()
 b.close()
