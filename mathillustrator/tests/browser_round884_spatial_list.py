"""Spatial list navigation, visible-value search and empty-state parity."""
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        root=page.locator('#objects-3d')
        expect(root.locator('.empty-objects')).to_have_text('No objects')
        entry=page.locator('#unified-algebra-input')
        for expression in ['t=Slider(-2,2,1,1)','u=Slider(0,10,1,7)']:
            entry.fill(expression);entry.press('Enter')
        a=root.locator('[data-slider="u"]');b=root.locator('[data-slider="t"]')
        expect(a).to_have_attribute('aria-posinset','1');expect(b).to_have_attribute('aria-setsize','2')
        a.focus();a.press('ArrowDown');expect(b).to_be_focused();expect(b).to_have_class('object algebra-object-row selected')
        b.press('Home');expect(a).to_be_focused();a.press('Enter');expect(a).to_be_focused()
        page.locator('#object-input-toggle').click();search=page.locator('#object-search');search.fill('7')
        expect(a).to_be_visible();expect(b).to_have_count(0)
        search.fill('not-a-match');expect(root.locator('.empty-objects')).to_have_text('No matches')
        assert not errors,errors
        print('Spatial list keyboard navigation, focus restoration, slider order/value search and empty states verified')
        print('PASS', flush=True)
    finally:browser.close()
