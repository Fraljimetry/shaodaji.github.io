"""Real Chromium CSS and canvas-scale policy checks; no PDF.js or device claims."""
from pathlib import Path
import sys, re
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'regression_tools'))
from p0_browser import inline_shell_browser

def run():
    count=0
    source=(ROOT/'js/30-rendering-navigation.js').read_text()
    helper=re.search(r'function readerRasterScale\(viewport\) \{.*?\n\}',source,re.S).group()
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
        for w,h,touch in [(320,568,True),(390,844,True),(844,390,True),(1024,768,True),(1440,900,False)]:
            ctx=browser.new_context(viewport={'width':w,'height':h},is_mobile=touch,has_touch=touch,device_scale_factor=3,reduced_motion='reduce')
            page=ctx.new_page(); inline_shell_browser(page,ROOT,None)
            for width,height in [(350,450),(612,792),(2448,3168),(8000,1000),(1000,8000),(12000,12000)]:
                dpr=page.evaluate('([src,w,h])=>new Function(src+";return readerRasterScale({width:"+w+",height:"+h+"})")()',[helper,width,height])
                if touch:
                    assert dpr<=2 and width*dpr<=4096.00001 and height*dpr<=4096.00001 and width*height*dpr*dpr<=8000000.001,(w,width,height,dpr)
                    if width<=612: assert dpr==2
                else: assert dpr==2
                count+=1
            assert page.locator('#primary-canvas-wrap').evaluate('e=>["auto","manipulation","pan-x pan-y pinch-zoom"].includes(getComputedStyle(e).touchAction)')==touch; count+=1
            assert page.locator('.sidebar-left').evaluate('e=>getComputedStyle(e).transitionDuration')=='0s'; count+=1
            if w<=860:
                # Repeated equal visual viewport notifications must not mutate inline styles.
                mutations=page.evaluate('''async()=>{const s=document.documentElement;let n=0;const observer=new MutationObserver(records=>n+=records.length);observer.observe(s,{attributes:true,attributeFilter:['style']});for(let i=0;i<20;i++)window.visualViewport.dispatchEvent(new Event('resize'));await Promise.resolve();observer.disconnect();return n;}''')
                assert mutations==0,(w,mutations); count+=1
            ctx.close()
        browser.close()
    print(f'{count} mobile raster and viewport assertions passed')
if __name__=='__main__':run()
