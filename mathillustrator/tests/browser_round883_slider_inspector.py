"""Spatial slider inspector exposes only applicable properties and localizes live controls."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        entry=page.locator('#unified-algebra-input');entry.fill('t=Slider(-2,2,1,1)');entry.press('Enter')
        row=page.locator('#objects-3d [data-slider="t"]');row.locator('.algebra-entry-label').click()
        root=page.locator('#properties')
        expect(root.locator('.slider-appearance-grid')).to_have_count(0)
        expect(root.locator('.slider-property-value-range')).to_be_visible()
        assert root.evaluate('e=>{const t=e.querySelector(".slider-property-track");return t.previousElementSibling.dataset.propertyLabel==="Expression" && t.nextElementSibling.classList.contains("slider-range-grid")}')
        before=json.loads(page.evaluate('window.__round36Snapshot()'))['algebra']['sliders'][0]
        page.locator('#ui-language').select_option('zh')
        expect(root.locator('[data-property-label="Minimum"]')).to_contain_text('最小值')
        expect(row.locator('.slider-play-toggle')).to_have_attribute('aria-label','播放滑块 t')
        page.locator('#ui-language').select_option('en')
        expect(root.locator('[data-property-label="Minimum"]')).to_contain_text('Minimum')
        expect(row.locator('.slider-play-toggle')).to_have_attribute('aria-label','Play slider t')
        assert before==json.loads(page.evaluate('window.__round36Snapshot()'))['algebra']['sliders'][0]
        page.locator('#scene3d-enable').uncheck()
        page.locator('#objects [data-slider="t"] .algebra-entry-label').click()
        expect(root.locator('.slider-appearance-grid')).to_be_visible()
        assert root.evaluate('e=>{const t=e.querySelector(".slider-property-track");return t.previousElementSibling.dataset.propertyLabel==="Expression" && t.nextElementSibling.classList.contains("slider-range-grid")}')
        assert not errors,errors
        print('Spatial slider applicability, bilingual controls, stored appearance and planar inspector verified')
        print('PASS', flush=True)
    finally:browser.close()
