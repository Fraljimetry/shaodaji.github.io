"""Spatial Basic has its own shared module and creates panel-only sliders."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True),wait_until='load')
        basic=page.locator('#spatial-basic-tools');geometry=page.locator('#spatial-geometry-tools')
        expect(basic).to_be_hidden()
        assert page.locator('#basic-tools [data-tool-choice]').evaluate_all("es=>es.map(e=>e.dataset.toolChoice)") == ['select','pan','slider']
        page.locator('#scene3d-enable').check()
        expect(basic).to_be_visible()
        assert basic.evaluate("e=>!!(e.compareDocumentPosition(document.querySelector('#spatial-geometry-tools'))&Node.DOCUMENT_POSITION_FOLLOWING)")
        expect(basic.locator('.tool')).to_have_count(3)
        assert basic.locator('.tool').evaluate_all("es=>es.map(e=>e.dataset.spatialTool??e.id)") == ['select','camera','spatial-add-slider']
        expect(geometry.locator('[data-spatial-tool=camera], [data-spatial-tool=select]')).to_have_count(0)
        basic.locator('[data-spatial-tool=select]').click()
        expect(basic.locator('[data-spatial-tool=select]')).to_have_attribute('aria-pressed','true')
        basic.locator('#spatial-add-slider').click()
        expect(page.locator('#objects-3d [data-slider=a1]')).to_be_visible()
        assert len(json.loads(page.evaluate('window.__round36Snapshot()'))['algebra']['sliders'])==1
        basic.locator('#spatial-add-slider').click()
        expect(page.locator('#objects-3d [data-slider=a2]')).to_be_visible()
        basic.locator('[data-spatial-tool=camera]').click()
        expect(basic.locator('[data-spatial-tool=camera]')).to_have_attribute('aria-pressed','true')
        page.locator('#ui-language').select_option('zh')
        assert basic.locator('#spatial-add-slider').inner_text()!='Slider'
        basic.locator('.section-drag-handle').press('Alt+ArrowDown')
        assert geometry.evaluate("e=>!!(e.compareDocumentPosition(document.querySelector('#spatial-basic-tools'))&Node.DOCUMENT_POSITION_FOLLOWING)")
        assert not errors,errors
        print('Spatial Basic, tool activation, slider creation, localization and visible-module keyboard reordering verified')
        print('PASS', flush=True)
    finally:browser.close()
