from playwright.sync_api import sync_playwright
from pathlib import Path
import re
root=Path.cwd();n=0
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 for name in ['expression-reference','user-guide']:
  html=(root/(name+'.html')).read_text();html=re.sub(r'<link rel="stylesheet" href="(docs/reference/[^"?]+)(?:\?[^" ]*)?">',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html);html=re.sub(r'<script src="(docs/reference/[^"?]+)(?:\?[^" ]*)?"></script>',lambda m:'<script>'+ (root/m[1]).read_text()+'</script>',html);page.set_content(html)
  for lang in ['en','zh']:
   if page.locator('html').get_attribute('data-lang')!=lang:page.locator('#lang-switch').click()
   for theme in ['light','dark']:
    if page.locator('html').get_attribute('data-theme')!=theme:page.locator('#theme-switch').click()
    for w in [320,390,768,1440]:
     page.set_viewport_size({'width':w,'height':850}); page.wait_for_timeout(40)
     result=page.evaluate('''()=>{let issues=[],count=0;for(const t of document.querySelectorAll('table')){if(!t.getClientRects().length)continue;count++;let h=[...t.rows[0].cells].map(c=>c.getBoundingClientRect());let right=t.getBoundingClientRect().right;for(const r of [...t.rows].slice(1)){for(const c of r.cells){let a=c.getBoundingClientRect();if(!h.some(x=>Math.abs(x.left-a.left)<2)||a.right>right+2)issues.push('grid '+c.textContent.slice(0,40));for(const k of c.querySelectorAll('code.signature'))if(k.getBoundingClientRect().right>a.right+1)issues.push('signature '+k.textContent)}}}return {issues,count,overflow:document.documentElement.scrollWidth>innerWidth+1}}''')
     assert not result['issues'] and not result['overflow'],(name,lang,theme,w,result);n+=1
  print(name,'passed',flush=True)
 assert not errors,errors
 print(n,'layout cases passed');b.close()
