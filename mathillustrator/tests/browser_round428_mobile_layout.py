"""Full-width touch layout, controls and drawer geometry; real Chromium emulation."""
import os, argparse
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html

SIZES = [(320,568),(360,640),(375,667),(390,844),(430,932),(568,320),
         (667,375),(844,390),(820,1180),(1024,768),(1366,1024)]

def run(mode):
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get('MATHILLUSTRATOR_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
        page = browser.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        html=inline_html(legacy_search_expanded=False)
        page.set_content(html,wait_until='load')
        page.wait_for_timeout(200)
        def tap(s):
            page.locator(s).tap();page.wait_for_timeout(100)
        def rect(s):
            r=page.locator(s).bounding_box();assert r,s;return r
        def within(r,w,h):
            return r['x']>=-1 and r['y']>=-1 and r['x']+r['width']<=w+1 and r['y']+r['height']<=h+1
        def overlap(a,b):
            return min(a['x']+a['width'],b['x']+b['width'])-max(a['x'],b['x'])>1 and min(a['y']+a['height'],b['y']+b['height'])-max(a['y'],b['y'])>1
        for three_d in ((False,True) if mode=='all' else (mode=='3d',)):
            if three_d:
                tap('#right-collapse');page.locator('#scene3d-enable').check();tap('#right-collapse')
            for w,h in SIZES:
                page.set_viewport_size({'width':w,'height':h});page.wait_for_timeout(120)
                canvas=rect('#drawing');assert abs(canvas['width']-w)<=1,(w,h,canvas)
                assert within(canvas,w,h) and canvas['height']>120,(w,h,canvas)
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1 && document.documentElement.scrollHeight<=innerHeight+1')
                controls=['#left-collapse','#right-collapse','#zoom-out','#zoom-reset','#zoom-in','#fit']+(['#auto-orbit'] if three_d else [])
                boxes=[rect(s) for s in controls]
                for s,b in zip(controls,boxes):
                    assert within(b,w,h) and b['width']>=43.9 and b['height']>=43.9,(w,h,s,b)
                for i,a in enumerate(boxes):
                    for j,b in enumerate(boxes[i+1:],i+1):assert not overlap(a,b),(w,h,controls[i],controls[j],a,b)
                header=[rect(s) for s in ['.brand','#undo','#redo','#new','#open','#save','#tikzcd-open','#export-open','.header-language-control','#help']]
                for i,a in enumerate(header):
                    assert within(a,w,h),(w,h,a)
                    for b in header[i+1:]:assert not overlap(a,b),(w,h,a,b)
                assert rect('.canvas-footer')['width']==canvas['width']
                assert page.locator('#mode-label').is_visible()
                for side in ('left','right'):
                    tap(f'#{side}-collapse');assert rect('#drawing')==canvas
                    panel=rect(f'.{side}panel');assert within(panel,w,h),(w,h,panel)
                    if side=='left':assert page.locator('#command').evaluate('(e)=>getComputedStyle(e).fontSize')=='16px'
                    tap(f'#{side}-collapse');assert rect('#drawing')==canvas
                if three_d:
                    tap('#auto-orbit');speed=rect('#auto-orbit-extension');assert within(speed,w,h),(w,h,speed)
                    assert not overlap(speed,rect('#mode-label')),(w,h,speed,rect('#mode-label'))
                    tap('#auto-orbit');page.locator('#drawing').tap(position={'x':w/2,'y':canvas['height']*.75});page.wait_for_timeout(100)
                print(f'PASS {"3D" if three_d else "2D"} {w}x{h}: full canvas, controls, header, drawers, footer',flush=True)
        page.set_viewport_size({'width':320,'height':568});page.wait_for_timeout(100)
        page.locator('#ui-language').select_option('zh');page.wait_for_timeout(100)
        assert within(rect('#ui-language'),320,568)
        tap('#left-collapse');assert page.locator('#command').is_visible();tap('#left-collapse')
        page.locator('#ui-language').select_option('en')
        assert not errors,errors
        print('PASS language switch and no uncaught browser errors',flush=True)
        browser.close()
if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--mode',choices=['all','2d','3d'],default='all');run(parser.parse_args().mode)
