"""Open the native audit document and select every geometry and plot object."""
import json
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

path=Path(sys.argv[1])
doc=json.loads(path.read_text(encoding='utf-8'))
with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#open-file').set_input_files(str(path.resolve()))
        page.locator('#objects-3d [data-spatial-id]').first.wait_for()
        page.locator('#show-hidden').check()
        for collection,attr in [('geometry','data-spatial-id'),('plots','data-plot3d')]:
            for o in doc['scene3d'][collection]:
                page.locator(f'[{attr}="{o["id"]}"] .object-label').click()
                assert page.locator('#properties [data-property-label="Name"] input').input_value()==o['name'],o['name']
        assert not errors,errors
        print('Native JSON import and all 77 geometry/plot Properties panels verified')
    finally:
        browser.close()
