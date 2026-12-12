"""Round 57: rendered inversion icon matches paired-point geometry in Chromium."""
import math,os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 try:
  page=b.new_page(viewport={'width':1480,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(inline_html(expose_state=True),wait_until='load');page.wait_for_timeout(250)
  result=page.evaluate('''() => {
   const icons=[...document.querySelectorAll('[data-tool-choice="circleInversion"] svg')];
   return icons.map(svg=>({
    rings:[...svg.querySelectorAll('circle:not([fill])')].map(c=>[+c.getAttribute('cx'),+c.getAttribute('cy'),+c.getAttribute('r')]),
    dots:[...svg.querySelectorAll('circle[fill="currentColor"]')].map(c=>[+c.getAttribute('cx'),+c.getAttribute('cy'),+c.getAttribute('r'),c.getAttribute('opacity')]),
    paths:[...svg.querySelectorAll('path')].map(c=>c.getAttribute('d'))
   }));
  }''')
  assert result,result
  assert all(g==result[0] for g in result),result
  for g in result:
   assert len(g['rings'])==1 and len(g['dots'])==2 and len(g['paths'])==1,g
   cx,cy,r=g['rings'][0];(x,y,rad,op),(xx,yy,rad2,op2)=g['dots']
   near=math.hypot(x-cx,y-cy);far=math.hypot(xx-cx,yy-cy)
   assert near<r<far and abs(near*far-r*r)<1e-8,g
   assert math.hypot(xx-x,yy-y)-rad-rad2>=2.2-1e-9,g
   assert (rad,rad2)==(2.8,2.8),g
   assert (op,op2)==(None,".35"),g
   assert all(-1.5+rad2<=v<=25.5-rad2 for v in (xx,yy)),g
   assert g['paths'][0]==f'M{x} {y}L{xx} {yy}',g
  planar=page.locator('[data-tool-choice="circleInversion"] svg').first
  sphere=page.locator('[data-spatial-tool="invertedPoint"] svg').first
  assert sphere.locator('ellipse').count()==1
  assert planar.inner_html()==sphere.evaluate("svg=>{const copy=svg.cloneNode(true);copy.querySelector('ellipse').remove();return copy.innerHTML}" )
  pyramid=page.locator('[data-spatial-tool="pyramid"] svg').first
  assert pyramid.locator('path[opacity=".35"]').get_attribute('d')=='M4 17L9 12L20 16M12 2L9 12'
  assert pyramid.locator('path:not([opacity])').get_attribute('d')=='M4 17L15 21L20 16M12 2L4 17M12 2L20 16M12 2L15 21'
  perimeter=page.locator('[data-tool-choice="perimeterMeasurement"] svg path').first
  assert perimeter.get_attribute('d')=='M1 21L6.4 3H23L17.6 21Z'
  assert perimeter.get_attribute('stroke-width')=='2.8'
  area=page.locator('[data-tool-choice="areaMeasurement"] svg path').first
  assert area.get_attribute('d')==perimeter.get_attribute('d')
  assert area.get_attribute('fill-opacity')=='.23'
  surface=page.locator('[data-spatial-tool="surfaceAreaMeasurement"] svg')
  assert surface.locator('path').get_attribute('d')==area.get_attribute('d')
  assert surface.locator('path').get_attribute('fill-opacity')=='.23'
  volume=page.locator('[data-spatial-tool="volumeMeasurement"] svg')
  assert volume.locator('text').count()==surface.locator('text').count()==0
  assert volume.locator('path').first.get_attribute('fill-opacity')=='.23'
  assert volume.locator('path').last.get_attribute('d')=='M1 8H16V23H1ZM1 8L7 2H22V17L16 23M16 8L22 2'
  field=page.locator('#export-width').locator('..')
  assert field.get_attribute('title')=='Range: 0-16384; 0 = auto'
  page.locator('#ui-language').select_option('zh')
  assert field.get_attribute('title')=='范围：0-16384；0 为自动'
  page.locator('#ui-language').select_option('en')
  assert field.get_attribute('title')=='Range: 0-16384; 0 = auto'
  assert not errors,errors
  print('ROUND57_CHROMIUM_PASS: unmarked inversion center, two distinct correctly inverse points, horizontal segment, no clipping')
 finally:b.close()
