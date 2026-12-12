"""Unified planar spline: actual clicks, closure and undo/redo."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True),wait_until='load')
        assert page.locator('[data-tool-choice="closedSpline"]').count()==0
        page.locator('[data-tool-choice="spline"]').click()
        rect=page.locator('#drawing').bounding_box()
        pts=[(rect['x']+rect['width']*.35,rect['y']+rect['height']*.35),(rect['x']+rect['width']*.55,rect['y']+rect['height']*.35),(rect['x']+rect['width']*.45,rect['y']+rect['height']*.55)]
        state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))['objects']
        for p in pts+[pts[0]]:page.mouse.click(*p)
        assert state()[-1]['type']=='spline' and state()[-1]['closed'] is True,state()
        result=state()[-1]
        page.locator('#undo').click();assert not any(o['type']=='spline' for o in state())
        page.locator('#redo').click();assert state()[-1]==result
        assert not errors,errors
        print('Unified planar closed spline: canvas clicks and undo/redo verified')
    finally:browser.close()
