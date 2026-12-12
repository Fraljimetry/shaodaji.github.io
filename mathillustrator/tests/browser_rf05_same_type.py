"""Same-type selection is transient and dimension/family scoped."""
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
            def same_type(row, root, count):
                row.locator('.object-menu-toggle').click()
                before = page.evaluate('window.__round36Snapshot()')
                page.locator('#object-action-menu [data-action=select-same-type]').click()
                assert page.locator(root+' .selected').count() == count
                assert page.evaluate('window.__round36Snapshot()') == before
            for source in ('A=(0,0)','B=(2,0)','Segment(A,B)'):
                command(source)
            same_type(page.locator('#objects [data-id=o1]'), '#objects', 2)
            page.locator('#scene3d-enable').check()
            for source in ('P=(0,0,0)','Q=(1,0,0)','Segment(P,Q)'):
                command(source)
            same_type(page.locator('#objects-3d [data-spatial-id=g1]'), '#objects-3d', 2)
            page.locator('#plot-mode').select_option('implicit3d')
            for expression in ('x^2+y^2+z^2=3','x^2+y^2+z^2=4'):
                page.locator('#command').fill(expression)
                page.locator('#command-form button').click()
            same_type(page.locator('#objects-3d [data-plot3d]').first, '#objects-3d', 2)
            assert not errors, errors
            print('Same-type planar and spatial selection; unchanged project snapshots: verified')
        finally:
            browser.close()


if __name__ == '__main__':
    run()
