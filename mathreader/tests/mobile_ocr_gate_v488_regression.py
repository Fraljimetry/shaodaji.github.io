"""Real shell geometry with controlled visual viewport; no genuine OCR claim."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'regression_tools'))
from p0_browser import inline_shell_browser
count=0
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in [(320,568),(393,660),(568,320),(852,393)]:
        page=browser.new_page(viewport={'width':w,'height':h},is_mobile=True,has_touch=True)
        inline_shell_browser(page,ROOT,None)
        page.evaluate("document.querySelector('#document-ocr-gate').classList.remove('is-hidden')")
        for scale,left,top,width,height in [(1,0,0,w,h),(2,30,40,w/2,h/2),(1,0,0,w,150)]:
            page.evaluate('''v=>{for(const [k,x] of Object.entries(v))Object.defineProperty(visualViewport,k,{configurable:true,value:x});visualViewport.dispatchEvent(new Event('resize'))}''',dict(scale=scale,offsetLeft=left,offsetTop=top,width=width,height=height))
            gate=page.locator('#document-ocr-gate').bounding_box()
            for k,v in [('x',left),('y',top),('width',width),('height',height)]:
                assert abs(gate[k]-v)<1,(w,h,k,gate,v);count+=1
            card=page.locator('.document-ocr-card').bounding_box()
            assert card['y']>=top-1 and card['y']+card['height']<=top+height+1,(gate,card);count+=1
            for selector in ['#document-ocr-primary','#document-ocr-secondary']:
                button=page.locator(selector);button.scroll_into_view_if_needed()
                b=button.bounding_box();assert b['height']>=44 and b['x']>=left-1 and b['x']+b['width']<=left+width+1,(selector,b,gate);count+=1
                assert b['y']>=top-1 and b['y']+b['height']<=top+height+1,(selector,b,gate);count+=1
        page.close()
    browser.close()
print(f'{count} OCR gate viewport assertions passed')
