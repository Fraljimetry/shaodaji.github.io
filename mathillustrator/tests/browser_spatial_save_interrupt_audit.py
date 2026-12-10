"""Save and export must not serialize an unfinished spatial camera preview."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900}, accept_downloads=True)
        page.set_default_timeout(10000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        page.locator('#geometry3d-tool').select_option('point', force=True)
        b=page.locator('#drawing').bounding_box(); x=b['x']+b['width']/2; y=b['y']+b['height']/2
        page.mouse.click(x,y)
        page.locator('[data-geometry3d-point="g1"]').wait_for(state='attached')
        state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        page.locator('#geometry3d-tool').select_option('camera', force=True)
        original=state()
        def orbit():
            page.mouse.move(x+100,y+80); page.mouse.down(); page.mouse.move(x+180,y+100,steps=4)
            assert state()['scene3d']['options']['yaw']!=original['scene3d']['options']['yaw']
        orbit()
        with page.expect_download() as saved: page.locator('#save').evaluate('el=>el.click()')
        page.mouse.up()
        assert json.loads(saved.value.path().read_bytes())==original, 'Save captured an unfinished orbit'
        assert state()==original
        orbit()
        page.locator('#export-open').evaluate('el=>el.click()')
        page.mouse.up()
        assert state()==original, 'Export retained unfinished orbit'
        with page.expect_download() as exported: page.locator('#export-options button',has_text='JSON').click()
        assert json.loads(exported.value.path().read_bytes())==original
        assert not errors, errors
        print('Spatial Save and Export preserve committed camera state')
    finally: browser.close()
