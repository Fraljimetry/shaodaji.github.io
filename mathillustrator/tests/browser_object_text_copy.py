"""Object menus expose exactly three basic actions, including derived geometry."""
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
        def enter(source):
            field = page.locator('#unified-algebra-input')
            field.fill(source)
            field.press('Enter')
        def check(row):
            before = page.evaluate('window.__round36Snapshot()')
            page.locator(row+' .object-menu-toggle').click()
            menu = page.locator('#object-action-menu')
            expect(menu).to_be_visible()
            assert menu.locator('button').evaluate_all('(xs)=>xs.map(x=>x.dataset.action)') == ['visibility','lock','delete']
            page.keyboard.press('Escape')
            expect(menu).to_be_hidden()
            assert page.evaluate('window.__round36Snapshot()') == before
        for source in ('A=(0.123456789,2)','B=(2,4)','M=Midpoint(A,B)'):
            enter(source)
        for row in ('#objects [data-id="o1"]','#objects [data-id="o3"]'):
            check(row)
        page.locator('#scene3d-enable').check()
        for source in ('P=(1,2,3)','Q=(3,4,5)','M=Midpoint(P,Q)'):
            enter(source)
        for row in ('#objects-3d [data-spatial-id="g1"]','#objects-3d [data-spatial-id="g3"]'):
            check(row)
        assert not errors, errors
        print('Verified exactly three actions and unchanged document for four geometry menus.')
    finally:
        browser.close()
