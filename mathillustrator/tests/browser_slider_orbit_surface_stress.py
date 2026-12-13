"""Stress concurrent slider/orbit playback and completed drawing updates."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        for expr in ('a=Slider(0,100,0.01,1,1,periodic)', 'b=Slider(0,100,0.01,2,2,oscillatory)', 'c=Slider(0,100,0.01,3,3,periodic)', 'P=(a/10,b/10,c/10)', 'O=(0,0,0)', 'L=Segment(O,P)'):
            box=page.locator('#unified-algebra-input');box.fill(expr);box.press('Enter')
        orbit=page.locator('#auto-orbit')
        def play(n): return page.locator(f'#objects-3d [data-slider="{n}"] .slider-play-toggle')
        def state():
            d=json.loads(page.evaluate('window.__round36Snapshot()'))
            return [d['scene3d']['options']['yaw'],*[s['value'] for s in d['algebra']['sliders']]]
        page.evaluate('''() => {window.paints=0;new MutationObserver(()=>window.paints++).observe(document.querySelector('#drawing'),{childList:true});}''')
        def advance(active, rotating, ms=1200):
            # Observe intermediate frames instead of comparing cycle endpoints.
            samples=page.evaluate('ms => new Promise(resolve => {\n                const start=performance.now(), samples=[];\n                function sample(now){\n                    const d=JSON.parse(window.__round36Snapshot());\n                    samples.push([d.scene3d.options.yaw,...d.algebra.sliders.map(s=>s.value),window.paints]);\n                    if(now-start>=ms)resolve(samples);else requestAnimationFrame(sample);\n                }\n                requestAnimationFrame(sample);\n            })',ms)
            before=samples[0]
            for i, expected in enumerate([rotating,*[n in active for n in 'abc']]):
                moved=any(abs((s[i]-before[i]+540)%360-180)>0.1 if i==0 else s[i]!=before[i] for s in samples)
                assert moved==expected,(i,before,samples[-1],active,rotating)
            if rotating or active: assert samples[-1][-1]>before[-1], 'No completed drawing update'
        for expr in ('a*sin(x)*cos(y)/20', 'b*cos(x)*sin(y)/20+c/50'):
            page.locator('#plot-mode').select_option('surface3d')
            page.locator('#command').fill(expr)
            page.locator('#command').press('Enter')
            page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
        page.locator('#scene3d-detail').evaluate('(e)=>{e.value=56;}')
        page.locator('#scene3d-detail').dispatch_event('change')
        page.wait_for_timeout(500)
        plots=json.loads(page.evaluate("window.__round36Snapshot()"))["scene3d"]["plots"]
        assert len(plots)==2 and all(p["kind"]=="surface3d" for p in plots),plots
        print("Verified surfaces:",len(plots),flush=True)
        print('Initial polygons:',page.locator('#drawing polygon').count(),flush=True)
        for cycle in range(1):
            if cycle%2: orbit.click()
            for n in 'abc':play(n).click()
            if not cycle%2:orbit.click()
            advance('abc',True)
            play('b').click();advance('ac',True)
            orbit.click();advance('ac',False)
            orbit.click();play('b').click();advance('abc',True)
            for n in 'abc':play(n).click()
            advance('',True);orbit.click();advance('',False)
            print(f'Cycle {cycle+1}: PASS',flush=True)
        for n in 'abc':play(n).click()
        orbit.click()
        for speed in (6,90,24,60,12,90):
            page.locator('#auto-orbit-speed').evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("input",{bubbles:true}));}',speed)
            advance('abc',True,800)
        print('6 live speed changes: PASS',flush=True)
        for _ in range(3):advance('abc',True,2000)
        print('6-second dense-surface sustained playback, all sliders and painted frames: PASS',flush=True)
        orbit.click()
        for n in 'abc':play(n).click()
        advance('',False,500)
        assert not errors,errors
        print('Final stop and no uncaught page errors: PASS',flush=True)
    finally:browser.close()
