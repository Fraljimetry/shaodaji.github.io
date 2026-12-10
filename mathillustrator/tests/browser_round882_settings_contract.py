"""Shared settings must not leak planar label visibility into spatial rendering."""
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
        snap=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        page.locator('#labels').uncheck()
        assert not snap()['settings']['showLabels']
        page.locator('#scene3d-enable').check()
        assert not page.locator('#labels').is_visible()
        entry=page.locator('#unified-algebra-input')
        entry.fill('A=(1,2,3)');entry.press('Enter')
        page.locator('[data-geometry3d-label]').first.wait_for(state='attached')
        old=snap()['settings']['width']
        field=page.locator('#default-width')
        field.fill('invalid');field.dispatch_event('change')
        assert snap()['settings']['width']==old
        assert float(field.input_value())==old
        field.fill(str(old));field.dispatch_event('change')
        assert snap()['settings']['width']==old
        page.locator('#scene3d-enable').uncheck()
        assert not page.locator('#labels').is_checked()
        assert not errors,errors
        print('Independent spatial labels and shared Settings validation verified')
        print('PASS', flush=True)
    finally:browser.close()
