"""A stale Recently Deleted button cannot restore a different snapshot."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import launch_portable_browser
from browser_round45_3d_trash_storage import html, TRASH


def run():
    with sync_playwright() as pw:
        browser = launch_portable_browser(pw)
        try:
            page = browser.new_page(viewport={'width': 1440, 'height': 900})
            page.set_default_timeout(6000)
            page.on('dialog', lambda dialog: dialog.accept())
            page.set_content(html({}), wait_until='load')
            snap = lambda: json.loads(page.evaluate('window.__round36Snapshot()'))
            trash = lambda: json.loads(page.evaluate('(key)=>localStorage.getItem(key)', TRASH))
            def enter(text):
                field = page.locator('#unified-algebra-input')
                field.fill(text)
                field.press('Enter')
            def delete(name):
                obj = next(o for o in snap()['objects'] if o['name'] == name)
                row = page.locator(f'#objects [data-id="{obj["id"]}"]')
                row.click()
                row.focus()
                page.keyboard.press('Delete')
            enter('A=(1,2)'); enter('B=(3,4)')
            delete('A')
            page.locator('#trash-items button').first.evaluate('e=>window.oldRestore=e')
            delete('B')
            assert len(trash()) == 2
            page.evaluate('window.oldRestore.click()')
            assert [o['name'] for o in snap()['objects']] == ['A']
            assert [e['objects'][0]['name'] for e in trash()] == ['B']
            before = snap(), trash()
            page.evaluate('window.oldRestore.click()')
            assert (snap(), trash()) == before
            page.locator('#trash-items button').first.evaluate('e=>e.click()')
            assert {o['name'] for o in snap()['objects']} == {'A', 'B'}
            assert trash() == []
            page.locator('#undo').click()
            assert [o['name'] for o in snap()['objects']] == ['A']
            assert trash()[0]['objects'][0]['name'] == 'B'
            page.locator('#redo').click()
            assert {o['name'] for o in snap()['objects']} == {'A', 'B'}
            assert trash() == []
            enter('t=Slider(0,10,1,2)'); enter('C=(t,1)')
            delete('C')
            slider = page.locator('#objects [data-slider="t"]')
            slider.click(); slider.focus(); page.keyboard.press('Delete')
            assert len(trash()) == 2 and trash()[1]['detachedDependencies'] is True
            enter('t=Slider(0,10,1,8)')
            before = snap(), trash()
            page.locator('#trash-items button').nth(1).evaluate('e=>e.click()')
            assert (snap(), trash()) == before, 'deleted formula rebound to replacement slider'
            enter('D=(t,2)'); delete('D')
            other = snap()
            other['meta']['title'] = 'Other project'
            other['algebra']['sliders'][0]['value'] = 3
            page.locator('#open-file').set_input_files({'name':'other.json','mimeType':'application/json','buffer':json.dumps(other).encode()})
            page.wait_for_function("JSON.parse(window.__round36Snapshot()).meta.title==='Other project'")
            assert trash()[0]['detachedDependencies'] is True
            before = snap(), trash()
            page.locator('#trash-items button').first.evaluate('e=>e.click()')
            assert (snap(), trash()) == before, 'deleted formula rebound across projects'
            # A deleted slider and a newly created spatial object cannot share
            # an input identity after restoration; retain the entire snapshot.
            enter('m=Slider(0,10,1,2)')
            slider = page.locator('#objects [data-slider="m"]')
            slider.click(); slider.focus(); page.keyboard.press('Delete')
            page.locator('#scene3d-enable').check(); enter('m=(1,2,3)')
            before = snap(), trash()
            page.locator('#trash-items button').first.evaluate('e=>e.click()')
            assert (snap(), trash()) == before, 'restore reused a spatial input name'
            assert 'already used' in page.locator('#toast').text_content()
            print('PASS Trash identity: stale callbacks, independent restores, undo/redo, slider binding and spatial name guards passed')
        finally:
            browser.close()


if __name__ == '__main__':
    run()
