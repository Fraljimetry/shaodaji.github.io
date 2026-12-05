"""Coincident points: cycle, preview, drag, undo, and ordinary picking."""
import json, os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 try:
  page=browser.new_page(viewport={'width':1440,'height':900});page.set_default_timeout(10000)
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(inline_html(expose_state=True),wait_until='load',timeout=45000)
  def snapshot():return json.loads(page.evaluate('window.__round36Snapshot()'))
  def cmd(text):
   page.locator('#plot-mode').select_option('function');page.locator('#command').fill(text);page.locator('#command-form button').click();page.wait_for_timeout(100)
  for text in ['A=(0,0)','B=(0,0)']:cmd(text)
  page.locator('[data-tool-choice="select"]').click()
  page.wait_for_timeout(400)
  box=page.locator('#drawing [data-id="o1"]').first.bounding_box();assert box
  x=box['x']+box['width']/2;y=box['y']+box['height']/2
  page.mouse.click(x+100,y+100);page.mouse.click(x,y)
  assert page.locator('#objects [data-id="o2"].selected').count(), 'top point not selected'
  page.keyboard.down('Control');page.mouse.click(x,y);page.keyboard.up('Control')
  assert page.locator('#objects [data-id="o1"].selected').count(), 'cycle failed'
  page.mouse.move(x+30,y+30);page.mouse.move(x,y)
  assert page.locator('#drawing [data-id="o1"].pick-preview').count(), "preview must follow selected point"
  page.mouse.down();page.mouse.move(x+80,y-60,steps=8);page.mouse.up();page.wait_for_timeout(250)
  points={o['id']:o['xy'] for o in snapshot()['objects'] if o['type']=='point'}
  assert points['o1']!=[0,0] and points['o2']==[0,0], points
  page.locator('#undo').click();page.wait_for_timeout(100)
  assert all(o['xy']==[0,0] for o in snapshot()['objects'] if o['type']=='point')
  assert not errors,errors
  print('ROUND466_OVERLAP_DRAG_PASS',flush=True)
 finally:browser.close()
