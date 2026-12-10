"""A completed slider must refresh while another slider continues playing."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        for spatial in (False, True):
            page=browser.new_page(viewport={'width':1440,'height':900})
            errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            page.set_content(inline_html(expose_state=True),wait_until='load')
            if spatial:page.locator('#scene3d-enable').check()
            for expr in ('a=Slider(0,10,0.1,1,0.5,periodic)','b=Slider(0,10,1,0,2,once)'):
                entry=page.locator('#unified-algebra-input');entry.fill(expr);entry.press('Enter')
            root='#objects-3d' if spatial else '#objects'
            def row(name):return page.locator(f'{root} [data-slider="{name}"]')
            def play(name):return row(name).locator('.slider-play-toggle')
            play('a').click();play('b').click()
            expect(play('b')).to_have_attribute('aria-label','Play slider b',timeout=5000)
            expect(row('b').locator('.algebra-entry-label')).to_have_text('b = 10')
            expect(play('a')).to_have_attribute('aria-label','Pause slider a')
            play('a').click()
            assert not errors,errors
            page.close()
        print('Concurrent one-shot completion verified in 2D and 3D')
        print('PASS', flush=True)
    finally:browser.close()
