"""Round 414: saved background, slider contrast and export pixels."""
import os,json
from xml.etree import ElementTree as ET
from PIL import Image
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html,download

def run():
 html=inline_html(legacy_search_expanded=False,expose_state=True)
 with sync_playwright() as pw:
  browser=pw.chromium.launch(headless=True,executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
  try:
   for theme in ([os.environ['MI_TEST_THEME']] if 'MI_TEST_THEME' in os.environ else ('light','dark')):
    for bg in ([os.environ['MI_TEST_BG']] if 'MI_TEST_BG' in os.environ else ('#ffffff','#000000')):
     page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
     errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
     def load(saved=None):
      entries=[['mathillustrator-ui-v1',json.dumps({'theme':theme})]]
      if saved is not None:entries.append(['mathillustrator-project-v1',json.dumps(saved)])
      seed='<script>Object.defineProperty(window,"localStorage",{configurable:true,value:(()=>{const m=new Map('+json.dumps(entries)+');return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)};})()});</script>'
      page.set_content(html.replace('<head>','<head>'+seed,1),wait_until='load')
      page.wait_for_function('typeof window.__round36Snapshot === "function"')
     snap=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
     load();fg='#000000' if bg=='#ffffff' else '#ffffff'
     if snap()['settings']['background']!=bg:page.locator('#background').click()
     for sel in ('#grid','#axes'):page.locator(sel).uncheck()
     page.locator('#export-scale').select_option('1')
     page.locator('#unified-algebra-input').fill('a = Slider(0, 10, 0.5, 3)');page.locator('#unified-algebra-input').press('Enter')
     group=page.locator('#drawing [data-slider-control="a"]');group.wait_for()
     assert group.locator('text').get_attribute('fill')==('#ffffff' if bg=='#000000' else '#334155')
     assert group.locator('rect').get_attribute('fill')==bg
     assert group.locator('circle').get_attribute('stroke')==('#ffffff' if bg=='#000000' else '#334155')
     saved=snap();page.close();page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True);page.on('pageerror',lambda e:errors.append(str(e)))
     load(saved);assert snap()['settings']['background']==bg;assert snap()['settings']['stroke']==fg
     for mode in (False,True):
      if mode:
       page.locator('#scene3d-enable').check();page.locator('#plot-mode').select_option('surface3d');page.locator('#command').fill('x+y');page.locator('#command-form button').click()
       assert snap()['scene3d']['plots'][-1]['color']==fg
      else:
       page.locator('#plot-mode').select_option('function');page.locator('#command').fill('x^2');page.locator('#command-form button').click();assert snap()['objects'][-1]['style']['stroke']==fg
      check='#scene3d-export-transparent' if mode else '#export-transparent'
      for transparent in (False,True):
       page.locator(check).set_checked(transparent)
       page.locator('#export-open').click();png=Image.open(download(page,'PNG')).convert('RGBA');pix=png.getpixel((2,2));assert pix[3]==(0 if transparent else 255),pix
       if not transparent:assert pix[:3]==((255,255,255) if bg=='#ffffff' else (0,0,0)),pix
       page.locator('#export-open').click();svg=ET.fromstring(download(page,'SVG').read_bytes())
       first=next(iter(svg),None)
       backgrounds=[e for e in svg if e.tag.endswith('rect') and e.get('fill')==bg and e.get('x') in ('0','0.0') and e.get('y') in ('0','0.0')]
       assert bool(backgrounds)==(not transparent),(mode,transparent,bg,ET.tostring(first)[:200] if first is not None else None)
       print('PASS',theme,bg,'3D' if mode else '2D','transparent' if transparent else 'opaque',flush=True)
     assert not errors,errors;page.close()
  finally:browser.close()
if __name__=='__main__':run()
