"""Mobile Chromium touch emulation: overlap hold, drag and cancellation."""
import json, os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html

with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 try:
  page=browser.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=2)
  page.set_default_timeout(10000)
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.on("dialog",lambda d:d.accept())
  page.set_content(inline_html(expose_state=True),wait_until='load',timeout=45000)
  def snapshot():return json.loads(page.evaluate('window.__round36Snapshot()'))
  d=snapshot();d['objects']=[{'id':f'o{i}','name':name,'type':'point','xy':[0,0],'hidden':False,'locked':False,'style':{'stroke':'#000000','fill':'#000000','width':2,'opacity':1,'pointSize':5}} for i,name in enumerate(['A','B'],1)];d['nextId']=3
  page.locator('#open-file').set_input_files({'name':'overlap.json','mimeType':'application/json','buffer':json.dumps(d).encode()})
  page.wait_for_function('JSON.parse(window.__round36Snapshot()).objects.length===2')
  page.wait_for_timeout(400)
  box=page.locator('#drawing circle[data-id="o1"]').first.bounding_box();assert box
  x=box['x']+box['width']/2;y=box['y']+box['height']/2
  cdp=page.context.new_cdp_session(page)
  def touch(typ,points=()):cdp.send('Input.dispatchTouchEvent',{'type':typ,'touchPoints':[{'x':a,'y':b,'id':i} for i,a,b in points]})
  def start():touch('touchStart',[(1,x,y)])
  def end():touch('touchEnd')
  def selected(i):return page.locator(f'#objects [data-id="o{i}"].selected').count()>0
  def hold():start();page.wait_for_timeout(650);end();page.wait_for_timeout(100)
  start();end();assert selected(2),'ordinary tap'
  hold();assert selected(1),'long press must cycle to underlying point'
  assert all(o['xy']==[0,0] for o in snapshot()['objects'])
  hold();assert selected(2),'second hold must cycle back'
  hold();assert selected(1)
  # Interrupt an in-progress hold with a second contact: no cycle or mutation.
  start();page.wait_for_timeout(300);touch('touchStart',[(1,x,y),(2,x+70,y)]);page.wait_for_timeout(350);end();page.wait_for_timeout(100)
  assert selected(1),'pinch interruption changed selection'
  assert all(o['xy']==[0,0] for o in snapshot()['objects'])
  start();page.wait_for_timeout(600);touch('touchCancel');page.wait_for_timeout(100)
  assert selected(1),'cancelled hold changed selection'
  start();touch('touchMove',[(1,x+45,y-35)]);end();page.wait_for_timeout(120)
  points={o['id']:o['xy'] for o in snapshot()['objects']};assert points['o1']!=[0,0] and points['o2']==[0,0],points
  assert not errors,errors
  print('ROUND468_MOBILE_OVERLAP_PASS tap, hold cycle, repeated hold, drag, no document mutation during holds',flush=True)
 finally:browser.close()
