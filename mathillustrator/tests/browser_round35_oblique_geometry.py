"""Round 35 real isolated Chromium: oblique and three-point geometry, pan, measures, colors and glyphs."""
import json,math,os,time
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html,cmd,download


from browser_smoke import saved_project as saved

def geometric(d,typ):
 return [o for o in d['objects'] if o['type']==typ and not o.get('edgeOf')]

def tap(page,dx,dy):
 box=page.locator('#drawing').bounding_box()
 page.mouse.click(box['x']+box['width']/2+dx,box['y']+box['height']/2+dy)

def run():
 with sync_playwright() as pw:
  b=pw.chromium.launch(headless=True,executable_path=os.environ.get('MATHILLUSTRATOR_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
  try:
   p=b.new_page(viewport={'width':1470,'height':890},accept_downloads=True)
   errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('dialog',lambda d:d.accept())
   p.set_content(inline_html(legacy_search_expanded=False),wait_until='load')
   p.locator('[data-tool-choice="parallelogram"]').wait_for(state='attached')
   assert saved(p)['settings']['background']=='#000000'
   assert p.locator('#default-stroke').input_value()=='#ffffff'
   assert p.locator('#default-fill').input_value()=='#ffffff'
   # Authorized changes to control-point glyphs; each reflects actual canvas taps.
   for name,count in [('point',1),('segment',2),('ray',2),('arrow',2),('bezier',4),('rectangle',4),('parallelogram',4)]:
    svg=p.locator(f'[data-tool-choice="{name}"] svg').inner_html()
    # Count only authored control-point circles; fixed icon snapshots check unchanged remainder.
    count_actual=p.locator(f'[data-tool-choice="{name}"] svg circle').count()
    assert count_actual==count,(name,count_actual,svg)
   for name in ['segment','ray']:
    radii=p.locator(f'[data-tool-choice="{name}"] svg circle').evaluate_all('cs=>cs.map(c=>+c.getAttribute("r"))')
    assert max(radii)-min(radii)<0.01,(name,radii)
   # Real three click constructions: side objects appear only after the third click.
   p.locator('[data-tool-choice="rectangle"]').click()
   tap(p,-210,-80);tap(p,-100,-155)
   assert not geometric(saved(p),'rectangle'),'Two taps must not finish an oblique rectangle'
   tap(p,-15,-85)
   d=saved(p);rect=geometric(d,'rectangle')[-1]
   assert len(rect['refs'])==3 and len([x for x in d['objects'] if x.get('edgeOf')==rect['id']])==4,d['objects']
   p.locator('[data-tool-choice="parallelogram"]').click()
   tap(p,105,75);tap(p,205,75);tap(p,245,-5)
   d=saved(p);para=geometric(d,'parallelogram')[-1]
   assert len(para['refs'])==3 and len([x for x in d['objects'] if x.get('edgeOf')==para['id']])==4
   assert all(x['style']['stroke']=='#ffffff' and x['style']['fill']=='#ffffff' for x in d['objects'])
   assert p.locator(f'#drawing [data-id="{rect["id"]}"]').count()>0
   assert p.locator(f'#drawing [data-id="{para["id"]}"]').count()>0
   # Undo/re-do preserves owned edge identities and boundary; JSON persists three refs.
   ids=[x['id'] for x in d['objects'] if x.get('edgeOf')==para['id']]
   p.locator('#undo').click();assert len(geometric(saved(p),'parallelogram'))==0
   p.locator('#redo').click();assert [x['id'] for x in saved(p)['objects'] if x.get('edgeOf')==para['id']]==ids
   # Persistence must read the three-ref owned sides without normalization or ID changes.
   clean=saved(p)
   p.locator('#open-file').set_input_files({'name':'r35.json','mimeType':'application/json','buffer':json.dumps(clean).encode()})
   p.wait_for_timeout(80)
   assert saved(p)['objects']==clean['objects']
   # General-purpose TikZ was retired; semantic diagrams reject geometric shapes.
   p.locator('#export-open').click()
   assert p.get_by_role('button',name='TikZ / PGF',exact=True).count()==0
   assert p.get_by_role('button',name='tikz-cd (semantic)',exact=True).is_disabled()
   svg=download(p,'SVG').read_text()
   assert svg.count('<polygon')>=2,svg[:300]
   # Segment and angle live measurements respond to dependencies.
   cmd(p,'A=(0,0)');cmd(p,'B=(3,4)');cmd(p,'C=(0,4)');cmd(p,'Segment(A,B)');cmd(p,'Angle(A,B,C)')
   d=saved(p);seg=next(x for x in d['objects'] if x['type']=='segment' and not x.get('edgeOf')); ang=geometric(d,'angle')[-1]
   p.locator(f'#objects [data-id="{seg["id"]}"]').click()
   assert 'Length (units)' in p.locator('#properties').inner_text()
   assert abs(float(p.locator('#properties .measurement-value').input_value())-5)<1e-7
   p.locator(f'#objects [data-id="{ang["id"]}"]').click()
   assert 'Angle (degrees)' in p.locator('#properties').inner_text()
   value=float(p.locator('#properties .measurement-value').input_value());assert 0<value<180,value
   # Move mode drag on empty canvas pans. Stay clear of the lower-canvas
   # transient notices and verify the actual hit target before each gesture.
   p.locator('[data-tool-choice="select"]').click()
   box=p.locator('#drawing').bounding_box();x=box['x']+box['width']*.88;y=box['y']+box['height']*.25
   # Rendering is scheduled with requestAnimationFrame. Wait for the actual
   # polygon displacement, not incidental hover/selection markup changes.
   polygon=p.locator(f'#drawing polygon[data-id="{rect["id"]}"], #drawing [data-id="{rect["id"]}"] polygon').first
   polygon.wait_for(state='attached')
   p.mouse.move(x,y)
   p.wait_for_timeout(150)
   assert p.evaluate('(xy)=>{const el=document.elementFromPoint(...xy);return !!el?.closest("#drawing")&&!el.closest("[data-id]");}',[x,y]),'Pan start must be blank canvas'
   before=polygon.bounding_box()
   p.mouse.down();p.mouse.move(x+65,y-45,steps=8);p.mouse.up()
   deadline=time.monotonic()+5
   while True:
    after=polygon.bounding_box(timeout=1000)
    if after and abs(after['x']-before['x']-65)<2 and abs(after['y']-before['y']+45)<2:break
    assert time.monotonic()<deadline,('Empty Move drag must pan scene',before,after)
    p.wait_for_timeout(50)
   assert p.locator('#drawing').get_attribute('data-tool')=='select','Pan gesture should not change the active tool'
   # Shift+drag on blank space creates a marquee, without moving the geometry.
   p.mouse.move(x,y)
   p.wait_for_timeout(150)
   before=polygon.bounding_box()
   assert p.evaluate('(xy)=>{const el=document.elementFromPoint(...xy);return !!el?.closest("#drawing")&&!el.closest("[data-id]");}',[x,y]),'Marquee start must be blank canvas'
   p.keyboard.down('Shift');p.mouse.down();p.mouse.move(x-45,y-30,steps=6);p.mouse.up();p.keyboard.up('Shift')
   p.wait_for_timeout(150)
   after=polygon.bounding_box()
   assert abs(after['x']-before['x'])<1 and abs(after['y']-before['y'])<1,(before,after)
   # Bilingual labels, 390px viewport; rich SVG export of both new polygons.
   p.locator('#ui-language').select_option('zh')
   p.locator(f'#objects [data-id="{seg["id"]}"]').click()
   assert p.locator('#properties .measurement-value').count()==1
   p.locator('#export-open').click();svg=download(p,'SVG').read_text();assert '<polygon' in svg and '<svg' in svg
   p.locator('#export-open').click() if p.locator('#export-open').is_visible() and not p.locator('#export-close').is_visible() else None
   p.set_viewport_size({'width':390,'height':780});assert p.locator('#drawing').is_visible()
   assert not errors,errors
   print('ROUND35_CHROMIUM_PASS: three-click oblique shapes + owned sides, 7 glyphs, white-on-black defaults, measurements, Move blank pan/Shift marquee, JSON/history/SVG, EN/ZH/mobile')
  finally:b.close()

if __name__=='__main__':run()
