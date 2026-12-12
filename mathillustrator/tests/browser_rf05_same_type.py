"""Retired object-menu actions stay absent in both dimensions."""
from playwright.sync_api import sync_playwright
from browser_smoke import launch_portable_browser
from browser_round45_3d_trash_storage import html


def run():
    with sync_playwright() as pw:
        browser = launch_portable_browser(pw)
        try:
            page = browser.new_page(viewport={'width':1440,'height':900})
            page.set_default_timeout(5000)
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.set_content(html({}), wait_until='load')
            def command(source):
                a = page.locator('#unified-algebra-input')
                a.fill(source)
                a.press('Enter')
            def compact_menu(row):
                row.locator('.object-menu-toggle').click()
                menu = page.locator('#object-action-menu')
                before = page.evaluate('window.__round36Snapshot()')
                actions = menu.locator('[data-action]').evaluate_all('(items) => items.map(e => e.dataset.action)')
                assert actions[:3] == ['visibility', 'lock', 'delete'], actions
                assert not set(actions) & {'select-same-type', 'copy-appearance', 'paste-appearance'}, actions
                assert page.evaluate('window.__round36Snapshot()') == before
                page.keyboard.press('Escape')
            for source in ('A=(0,0)','B=(2,0)','Segment(A,B)'):
                command(source)
            compact_menu(page.locator('#objects [data-id=o1]'))
            page.locator('#scene3d-enable').check()
            for source in ('P=(0,0,0)','Q=(1,0,0)','Segment(P,Q)'):
                command(source)
            compact_menu(page.locator('#objects-3d [data-spatial-id=g1]'))
            page.locator('#plot-mode').select_option('implicit3d')
            for expression in ('x^2+y^2+z^2=3','x^2+y^2+z^2=4'):
                page.locator('#command').fill(expression)
                page.locator('#command-form button').click()
            compact_menu(page.locator('#objects-3d [data-plot3d]').first)
            assert not errors, errors
            print('Retired actions absent in planar geometry, spatial geometry and spatial plots; snapshots unchanged')
        finally:
            browser.close()


if __name__ == '__main__':
    run()
