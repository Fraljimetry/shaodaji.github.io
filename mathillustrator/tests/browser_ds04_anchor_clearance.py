from pathlib import Path
import re
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
html=(root/'expression-reference.html').read_text()
html=re.sub(r'<link rel="stylesheet" href="(docs/reference/[^"?]+)(?:\?[^\"]*)?">',lambda m:'<style>'+(root/m[1]).read_text()+'</style>',html)
html=re.sub(r'<script src="(docs/reference/[^"?]+)(?:\?[^\"]*)?"></script>',lambda m:'<script>'+(root/m[1]).read_text()+'</script>',html)
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page=browser.new_page(reduced_motion='reduce');page.set_default_timeout(5000)
    page.set_content(html)
    page.add_style_tag(content='html{scroll-behavior:auto!important}')
    n=0
    for width,height in [(1440,850),(768,850),(390,850),(320,850),(390,400)]:
        page.set_viewport_size({'width':width,'height':height})
        for lang in ['en','zh']:
            if page.locator('html').get_attribute('data-lang')!=lang: page.locator('#lang-switch').click()
            for theme in ['light','dark']:
                if page.locator('html').get_attribute('data-theme')!=theme: page.locator('#theme-switch').click()
                r=page.evaluate('''()=>{const s=document.querySelector('#real-functions');s.scrollIntoView({block:'start',behavior:'instant'});const header=document.querySelector('.header').getBoundingClientRect();const search=document.querySelector('.ref-search');const sticky=getComputedStyle(search).position==='sticky';return {top:s.getBoundingClientRect().top,bottom:Math.max(header.bottom,sticky?search.getBoundingClientRect().bottom:0),sticky}}''')
                assert r['top']>=r['bottom']-1,(width,height,lang,theme,r)
                n+=1
    print(n,'anchor clearance checks passed');browser.close()
