"""Chromium shell geometry, not PDF.js or physical device certification."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'regression_tools'))
from p0_browser import inline_shell_browser

def run():
    count=0
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
        for w,h in [(320,568),(360,640),(393,660),(430,740),(568,320),(667,375),(852,393),(768,1024)]:
            ctx=browser.new_context(viewport={'width':w,'height':h},is_mobile=True,has_touch=True)
            page=ctx.new_page();inline_shell_browser(page,ROOT,None)
            page.evaluate("""()=>{document.querySelector('#welcome').classList.add('is-hidden');document.querySelector('#pdf-workspace').classList.remove('is-hidden');document.querySelector('#crossdoc-return').classList.remove('is-hidden');document.querySelector('#page-count').textContent='1234'}""")
            for lang in ['en','zh']:
                if lang=='zh':page.locator('#language-button').click()
                for theme in ['light','dark']:
                    if theme=='dark':page.locator('#theme-button').click()
                    bar=page.locator('#reader-toolbar').bounding_box(); canvas=page.locator('#primary-canvas-wrap').bounding_box()
                    assert bar['height'] <= (54 if w>=560 else 100),(w,h,bar);count+=1
                    assert canvas['height']>=h-155,(w,h,canvas);count+=1
                    assert canvas['width']>=w-1;count+=1
                    for ident in ['mobile-left-toggle','reading-back','crossdoc-return','prev-page','page-number','next-page','zoom-out','zoom-label','zoom-in','mobile-right-toggle']:
                        b=page.locator('#'+ident).bounding_box();assert b['width']>=44 and b['height']>=44 and b['x']>=-1 and b['x']+b['width']<=w+1,(w,ident,b);count+=1
                    for side in ['left','right']:
                        page.locator(f'#mobile-{side}-toggle').click(); assert page.locator(f'#mobile-{side}-close').is_visible();count+=1
                        page.locator(f'#mobile-{side}-close').click()
                    if theme=='dark':page.locator('#theme-button').click()
            print(f'{w}x{h}: toolbar {bar["height"]:.0f}px; reading {canvas["height"]:.0f}px ({canvas["height"]/h:.1%})',flush=True)
            ctx.close()
        browser.close()
    print(f'{count} campaign geometry and interaction assertions passed')
if __name__=='__main__':run()
