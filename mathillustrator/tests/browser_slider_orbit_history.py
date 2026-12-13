"""Concurrent animation history and final-frame lifecycle regression."""
import json
import re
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
        for expr in ('a=Slider(0,100,0.01,1,1,periodic)', 'P=(a/10,1,2)'):
            box=page.locator('#unified-algebra-input');box.fill(expr);box.press('Enter')
        orbit=page.locator('#auto-orbit')
        play=page.locator('#objects-3d [data-slider="a"] .slider-play-toggle')
        def snapshot(): return json.loads(page.evaluate('window.__round36Snapshot()'))
        def drawing():
            # MathJax allocates fresh unique glyph IDs each render.
            return re.sub(r'mi-math-\d+-', 'mi-math-ID-', page.locator('#drawing').inner_html())
        def settled():
            page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
            before=snapshot(); html=drawing()
            page.wait_for_timeout(500)
            assert snapshot()==before,'Document still changing'
            assert drawing()==html,'Drawing still changing'
            assert orbit.get_attribute('aria-pressed')=='false'
            assert play.get_attribute('aria-label')=='Play slider a'
            return before,html
        for slider_first in (True,False):
            first,second=(play,orbit) if slider_first else (orbit,play)
            first.click();page.wait_for_timeout(150);second.click()
            page.wait_for_timeout(600)
            page.locator('#undo').click()
            undone=settled()
            page.locator('#redo').click()
            redone=settled()
            assert undone[0]!=redone[0], 'Redo did not restore a different state'
            page.locator('#undo').click();again=settled();assert again[0]==undone[0], ('undo document differs',again[0]['scene3d']['options']['yaw'],undone[0]['scene3d']['options']['yaw']);assert again[1]==undone[1], 'undo SVG differs'
            page.locator('#redo').click();assert settled()==redone
            print(f'Concurrent undo/redo, slider_first={slider_first}: PASS',flush=True)
        play.click();orbit.click();page.wait_for_timeout(1000)
        orbit.click();play.click();final=settled()
        page.locator('#undo').click();settled()
        page.locator('#redo').click();assert settled()==final
        assert not errors,errors
        print('Final document and drawing restored exactly by redo; no uncaught errors: PASS',flush=True)
    finally: browser.close()
