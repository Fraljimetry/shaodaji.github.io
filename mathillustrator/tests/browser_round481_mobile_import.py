"""Mobile file chooser, replacement confirmation and invalid import preservation."""
import json, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in [(320,568),(844,390)]:
        page=browser.new_page(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,accept_downloads=True)
        page.set_default_timeout(5000)
        errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
        snap=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        page.locator('#left-collapse').tap()
        entry=page.locator('#unified-algebra-input');entry.fill('A=(1,2)');entry.press('Enter')
        page.locator('#left-collapse').tap()
        before=snap()
        page.locator('#export-open').tap()
        with page.expect_download() as dl:
            page.get_by_role('button',name='JSON project',exact=True).tap()
        saved=dl.value.path().read_bytes()
        page.locator('#left-collapse').tap();entry.fill('B=(3,4)');entry.press('Enter');page.locator('#left-collapse').tap()
        changed=snap();assert len(changed['objects'])==len(before['objects'])+1
        def upload(data,accept):
            page.once('dialog',lambda d:d.accept() if accept else d.dismiss()) if accept is not None else None
            with page.expect_file_chooser() as chooser:
                page.locator('#open').tap()
            chooser.value.set_files({'name':'project.json','mimeType':'application/json','buffer':data})
            page.wait_for_function("document.querySelector('#open-file').value === ''")
        upload(saved,False); assert snap()==changed
        upload(b'{invalid',None);assert snap()==changed
        upload(saved,True);assert snap()==before,(snap(),before)
        assert not errors,errors
        print('PASS mobile file chooser, rejected replacement, invalid JSON, saved-state restoration',w,h,flush=True)
        page.close()
    browser.close()
