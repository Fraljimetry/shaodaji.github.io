"""Round 169: coordinate system selector in both locales."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 try:
  for width in (1440,390):
   page=browser.new_page(viewport={'width':width,'height':900})
   page.set_content(inline_html(expose_state=True),wait_until='load',timeout=45000)
   if width<700:page.locator("#left-collapse").click()
   page.locator('#plot-mode').select_option('parametric')
   page.locator('#command').fill('cos(t)')
   page.locator('#command-y').fill('sin(t)')
   page.locator('#command').press('Enter')
   assert page.locator('#properties').get_by_label('Coordinate system').count()==1
   assert page.locator('#properties').get_by_role('option',name='Polar',exact=True).count()==1
   page.locator('#ui-language').select_option('zh')
   assert page.locator('#properties').get_by_label('坐标系').count()==1
   assert page.locator('#properties').get_by_role('option',name='极坐标',exact=True).count()==1
   page.close()
   print('PASS',width,flush=True)
 finally:browser.close()
