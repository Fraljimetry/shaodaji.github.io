"""Touch-only construction workflow and palette target audit."""
import json, os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
 try:
  page=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
  page.set_default_timeout(5000)
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
  def tool(t):
   page.locator('#right-collapse').tap();page.locator(f'[data-tool-choice="{t}"]').tap();page.locator('#right-collapse').tap()
  def tap(x,y):
   r=page.locator('#drawing').bounding_box();page.touchscreen.tap(r['x']+r['width']*x,r['y']+r['height']*y);page.wait_for_timeout(80)
  def objs():return json.loads(page.evaluate('window.__round36Snapshot()'))['objects']
  for name,coords,typ in [('segment',[(.22,.35),(.72,.35)],'segment'),('circle',[(.3,.60),(.52,.60)],'circle'),('polyline',[(.2,.75),(.4,.8),(.7,.75)],'polyline')]:
   tool(name);n=len(objs())
   for xy in coords:tap(*xy)
   if name=='polyline':page.locator('#finish-construction').tap()
   assert any(o['type']==typ for o in objs()[n:]),(name,objs()[n:])
   print('PASS touch construction',name,flush=True)
  tool('segment');n=len(objs());tap(.15,.5);tool('point');tap(.8,.55)
  assert not any(o['type']=='segment' for o in objs()[n:]),objs()[n:]
  print('PASS switching incomplete construction',flush=True)
  for w,h in [(320,568),(390,844),(820,1180),(844,390)]:
   page.set_viewport_size({'width':w,'height':h});page.locator('#right-collapse').tap()
   sizes=page.locator('button[data-tool-choice]').evaluate_all('els=>els.filter(e=>e.getClientRects().length).map(e=>({name:e.dataset.toolChoice,w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height}))')
   assert sizes and all(s['w']>=44 and s['h']>=44 for s in sizes), (w,h,sizes)
   print('PASS palette targets',w,h,len(sizes),flush=True)
   page.locator('#right-collapse').tap()
  assert not errors,errors
 finally:b.close()
