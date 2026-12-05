"""Real Chromium shell geometry; no PDF.js or physical keyboard claims."""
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
        for w,h in [(320,568),(390,844),(430,300),(768,600)]:
            ctx=browser.new_context(viewport={'width':w,'height':h},is_mobile=True,has_touch=True)
            page=ctx.new_page(); inline_shell_browser(page,ROOT,None)
            # Expose real reference pane DOM without claiming to render a PDF.
            page.evaluate("""()=>{document.querySelector('.welcome').classList.add('is-hidden');const x=document.querySelector('#pdf-workspace');x.classList.remove('is-hidden');x.classList.add('has-reference');document.querySelector('#reference-pane').classList.remove('is-hidden');}""")
            ref=page.locator('#reference-pane').bounding_box(); primary=page.locator('#primary-pane').bounding_box()
            assert abs(ref['width']-primary['width'])<2,(w,ref,primary); count+=1
            for ident in ['reference-prev','reference-next','unpin-page']:
                b=page.locator('#'+ident).bounding_box(); assert b['height']>=44 and b['width']>=44 and b['x']+b['width']<=w+1,(w,ident,b); count+=1
            page.keyboard.press('Control+k'); page.locator('#command-input').wait_for(state='visible')
            # Deterministic visual-viewport contraction, not actual keyboard input.
            page.evaluate("""()=>{Object.defineProperty(window.visualViewport,'height',{configurable:true,value:180});window.visualViewport.dispatchEvent(new Event('resize'));}""")
            card=page.locator('.command-palette-card').bounding_box(); inp=page.locator('#command-input').bounding_box()
            assert card['y']+card['height']<=181,(w,card); count+=1
            assert inp['y']+inp['height']<=181 and page.locator('#command-input').evaluate("e=>getComputedStyle(e).fontSize")=='16px'; count+=1
            page.keyboard.press('Escape')
            page.evaluate("""()=>{delete window.visualViewport.height;window.visualViewport.dispatchEvent(new Event('resize'));document.querySelector('#reference-pane').classList.add('is-hidden');document.querySelector('#pdf-workspace').classList.remove('has-reference');}""")
            page.locator('body').click(position={'x':5,'y':5}); page.keyboard.press('d'); page.locator('#settings-display-group>summary').wait_for(state='visible')
            for selector in ['#settings-display-group>summary','#flow-single','#page-tone','#reset-display']:
                b=page.locator(selector).bounding_box(); assert b['height']>=44,(w,selector,b); count+=1
            page.locator('#mobile-right-close').tap()
            page.evaluate("document.querySelector('#document-ocr-gate').classList.remove('is-hidden')")
            gate=page.locator('#document-ocr-gate').bounding_box(); card=page.locator('.document-ocr-card').bounding_box(); assert card['y']>=gate['y']-1 and card['y']+card['height']<=gate['y']+gate['height']+1,(w,gate,card); count+=1
            ctx.close()
        browser.close()
    print(f'{count} mobile reference/dialog assertions passed')
if __name__=='__main__': run()
