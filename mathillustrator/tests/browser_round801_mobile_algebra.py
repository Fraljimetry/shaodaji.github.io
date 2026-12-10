"""Portable narrow-viewport Algebra and Properties editing; no native keyboard claim."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width':390,'height':844}, has_touch=True)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
        page.locator('#right-collapse').tap()
        page.locator('#scene3d-enable').check()
        page.locator('#right-collapse').tap()
        page.locator('#left-collapse').tap()
        entry=page.locator('#unified-algebra-input')
        def state(): return json.loads(page.evaluate('window.__round36Snapshot()'))
        for s in ['t=Slider(-2,2,1,1)','P=(t,1/t,1)']:
            entry.tap();entry.fill(s);entry.press('Enter')
        entry.tap();entry.fill('Q=(t,2,3)')
        before=state()
        for w,h in [(844,390),(320,640),(390,844)]:
            page.set_viewport_size({'width':w,'height':h})
            expect(entry).to_be_visible()
            expect(entry).to_have_value('Q=(t,2,3)')
            expect(entry).to_be_focused()
            assert entry.evaluate('(e)=>parseFloat(getComputedStyle(e).fontSize)>=16')
            assert state()['scene3d']['geometry']==before['scene3d']['geometry']
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        entry.press('Enter')
        assert len(state()['scene3d']['geometry'])==2
        page.locator('[data-spatial-id="g1"]').tap()
        field=page.locator('#properties [data-property-label="Expression"] input')
        expect(field).to_be_visible()
        expect(field).to_have_value('(t, 1/t, 1)')
        field.fill('(t, 2*t, 1)');field.press('Tab')
        assert state()['scene3d']['geometry'][0]['xyzExpr']==['t','2*t','1']
        assert not errors,errors
        print('PASS: mobile Algebra draft, viewport transitions and spatial Properties edit')
    finally: browser.close()
