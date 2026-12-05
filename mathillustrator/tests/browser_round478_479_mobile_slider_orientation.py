"""Touch slider playback and viewport transitions with a live dependency."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in [(390,844),(820,1180)]:
        page=browser.new_page(viewport={'width':w,'height':h},has_touch=True,is_mobile=True)
        page.set_default_timeout(5000)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
        snap=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        slider=lambda:next(s for s in snap()['algebra']['sliders'] if s['name']=='a')
        point=lambda:next(o for o in snap()['objects'] if o['name']=='P')
        page.locator('#left-collapse').tap()
        entry=page.locator('#unified-algebra-input')
        for expr in ['a=Slider(0,10,0.1,2,1,oscillatory)','P=(a,3)']:
            entry.fill(expr);entry.press('Enter')
        page.get_by_role('button',name='Play slider a').tap()
        page.wait_for_timeout(250)
        live=snap() # Compare both values within one animation frame.
        a=next(s for s in live['algebra']['sliders'] if s['name']=='a')['value']
        x=next(o for o in live['objects'] if o['name']=='P')['xy'][0]
        assert a!=2
        assert abs(x-a)<1e-7
        page.get_by_role('button',name='Pause slider a').tap()
        stopped=slider()['value'];page.wait_for_timeout(200)
        assert slider()['value']==stopped
        print('PASS 478 playback, pause, dependency',w,h,flush=True)
        for width,height in [(h,w),(w,h),(h,w),(w,h)]:
            page.set_viewport_size({'width':width,'height':height});page.wait_for_timeout(180)
            assert abs(page.locator('#drawing').bounding_box()['width']-width)<=1
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
            assert slider()['value']==stopped and abs(point()['xy'][0]-stopped)<1e-7
            assert page.locator('#unified-algebra-input').is_visible()
        page.locator('#left-collapse').tap()
        assert not errors,errors
        print('PASS 479 repeated orientation, drawer and model preservation',w,h,flush=True)
        page.close()
    browser.close()
