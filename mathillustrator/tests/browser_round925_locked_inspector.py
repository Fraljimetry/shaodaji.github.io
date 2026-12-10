"""Locked single-object inspectors retain their mathematical and appearance fields."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser, cmd

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(expose_state=True),wait_until='load')
        cmd(page,'A=(1,2)')
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        a=next(o for o in doc['objects'] if o['name']=='A');a['locked']=True
        def load():
            page.locator('#open-file').set_input_files({'name':'locked.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        def check():
            expect(page.locator('#properties .construction-expression-editor')).to_have_count(1)
            expect(page.locator('#properties .construction-expression-editor')).to_have_attribute('readonly','')
            assert page.locator('#properties input:not([readonly]):not([disabled]),#properties select:not([disabled]),#properties button:not([disabled])').count()==0
        load();page.locator(f'#objects [data-id="{a["id"]}"] .object-label').click();check()
        page.locator('#scene3d-enable').check()
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        doc['scene3d']['geometry']=[{'id':'a','type':'point','name':'A','xyz':[1,2,3],'locked':True},{'id':'b','type':'point','name':'B','xyz':[2,3,4]},{'id':'s','type':'segment','name':'S','refs':['a','b']}]
        load()
        for key in ('a','s'):
            page.locator(f'[data-spatial-id="{key}"] .object-label').click();check()
        print('Round 925 locked inspector Chromium PASS')
    finally:browser.close()
