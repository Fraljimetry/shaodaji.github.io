"""Current Chromium contract: more than three independently visible 3D plots."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium


def run():
    with sync_playwright() as pw:
        browser = launch_chromium(pw)
        try:
            page = browser.new_page(viewport={'width': 1440, 'height': 900}, accept_downloads=True)
            page.set_default_timeout(15000)
            errors = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.on('dialog', lambda dialog: dialog.accept())
            page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
            def snapshot():
                return json.loads(page.evaluate('window.__round36Snapshot()'))
            def visible():
                return [p['id'] for p in snapshot()['scene3d']['plots'] if not p['hidden']]
            def finished():
                page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
                assert 'PLOT LIMIT' not in page.locator('#render-info').inner_text()
            page.locator('#scene3d-enable').check()
            page.locator('#plot-mode').select_option('surface3d')
            for i in range(6):
                page.locator('#command').fill(str(i / 2))
                page.locator('#command-form button').click()
                finished()
                assert len(visible()) == i + 1
            ids = visible()
            total = page.locator('#drawing polygon').count()
            assert total > 0
            row = page.locator(f'#objects-3d [data-plot3d="{ids[0]}"]')
            row.locator('.object-menu-toggle').click()
            page.locator('#object-action-menu').get_by_role('menuitem', name='Hide', exact=True).click()
            finished()
            assert visible() == ids[1:]
            assert page.locator('#drawing polygon').count() < total
            page.locator('#undo').click()
            finished()
            assert visible() == ids
            page.locator('#redo').click()
            finished()
            assert visible() == ids[1:]
            if not page.locator('#show-hidden').is_checked():
                page.locator('#show-hidden').check()
            row.locator('.object-menu-toggle').click()
            page.locator('#object-action-menu').get_by_role('menuitem', name='Show', exact=True).click()
            finished()
            assert visible() == ids
            with page.expect_download() as save:
                page.locator('#save').click()
            saved = json.loads(save.value.path().read_text())
            assert [p['id'] for p in saved['scene3d']['plots'] if not p['hidden']] == ids
            page.locator('#new').click()
            page.locator('#open-file').set_input_files({'name': 'six.json', 'mimeType': 'application/json', 'buffer': json.dumps(saved).encode()})
            page.wait_for_function('JSON.parse(window.__round36Snapshot()).scene3d.plots.length === 6')
            finished()
            assert visible() == ids
            with page.expect_download() as exported:
                page.locator('#export-open').click()
                page.locator('#export-options button').filter(has_text='SVG').click()
            assert exported.value.path().read_text().count('<polygon') == page.locator('#drawing polygon').count()
            assert not errors, errors
            print('PASS ROUND520_CHROMIUM: six visible plots, hide/show, undo/redo, save/import, SVG verified')
        finally:
            browser.close()


if __name__ == '__main__':
    run()
