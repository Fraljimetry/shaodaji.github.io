"""Bilingual inherited-lock explanations in the existing inspector and menu."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser, cmd
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(expose_state=True),wait_until='load')
        cmd(page,'A=(1,2)');cmd(page,'B=(3,4)')
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        a=next(o for o in doc['objects'] if o['name']=='A');a['locked']=True
        def load():
            page.locator('#open-file').set_input_files({'name':'locks.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        page.locator('#scene3d-enable').check()
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        doc['scene3d']['geometry']=[{'id':'a','type':'point','name':'A','xyz':[1,2,3],'locked':True},{'id':'b','type':'point','name':'B','xyz':[2,3,4]},{'id':'s','type':'segment','name':'S','refs':['a','b']}]
        load()
        row=page.locator('[data-spatial-id="s"]');row.locator('.object-label').click()
        for lang,phrase in [('en','Locked by A'),('zh','由以下对象锁定：A')]:
            page.locator('#ui-language').select_option(lang)
            expect(page.locator('#properties')).to_contain_text(phrase)
            row.locator('.object-menu-toggle').click()
            expect(page.locator('#object-action-menu [data-action="lock"]')).to_have_attribute('title',__import__('re').compile(phrase))
            page.keyboard.press('Escape')
        print('LOCK_EXPLANATION_PASS: spatial inspector and menu, English and Chinese')
    finally:browser.close()
