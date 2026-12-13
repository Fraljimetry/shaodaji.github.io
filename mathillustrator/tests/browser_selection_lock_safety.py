"""Real inspector/selection workflows: inherited locks, stale edits and multiple sliders."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import launch_portable_browser
from browser_round45_3d_trash_storage import html, TRASH


def run():
    with sync_playwright() as pw:
        browser = launch_portable_browser(pw)
        try:
            page = browser.new_page(viewport={'width': 1440, 'height': 900})
            page.set_default_timeout(6000)
            errors = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.on('dialog', lambda dialog: dialog.accept())
            page.set_content(html({}), wait_until='load')
            snap = lambda: json.loads(page.evaluate('window.__round36Snapshot()'))
            algebra = page.locator('#unified-algebra-input')
            def enter(text):
                algebra.fill(text)
                algebra.press('Enter')
            def field(name):
                return page.locator(f'#properties [data-property-label="{name}"] input')
            def retain(name):
                field(name).evaluate('e=>window.retainedEditor=e')
            def stale(value):
                page.evaluate('(v)=>{window.retainedEditor.value=v;window.retainedEditor.dispatchEvent(new Event("change"));}', str(value))
            def planar(name):
                return next(o for o in snap()['objects'] if o['name'] == name)
            def row(name):
                return page.locator(f'#objects [data-id="{planar(name)["id"]}"]').first
            def select_many(rows):
                rows[0].click()
                for item in rows[1:]:
                    item.click(modifiers=['Control'])
            def edit(name, value):
                field(name).fill(str(value))
                field(name).press('Tab')
            def lock(row, action='lock'):
                row.locator('.object-menu-toggle').click()
                page.locator(f'#object-action-menu [data-action={action}]').click()

            for text in ('A=(0,0)', 'B=(2,0)', 'C=(0,2)', 'D=(2,2)', 'S=Segment(A,B)', 'T=Segment(C,D)'):
                enter(text)
            lock(row('A'))
            row('S').click()
            expect(field('Opacity')).to_have_attribute('readonly', '')
            before = planar('S')
            select_many([row('S'), row('T')])
            expect(page.locator('#properties .bulk-heading')).to_have_text('2 selected · 1 editable · 1 locked')
            edit('Opacity', .35)
            assert planar('S') == before, 'bulk edit modified an inherited-locked segment'
            assert planar('T')['style']['opacity'] == .35
            page.locator('#undo').click()
            assert planar('T')['style']['opacity'] != .35
            select_many([row('S'), row('A')])
            expect(page.locator('#properties .bulk-heading')).to_have_text('2 selected · 0 editable · 2 locked')
            expect(field('Opacity')).to_have_count(0)
            print('Inherited planar locks: individual, mixed and fully locked selections passed', flush=True)

            row('T').click(); retain('Opacity')
            before = snap()
            select_many([row('C'), row('T')])
            stale(.77)
            assert snap() == before, 'stale planar editor modified new bulk selection'
            expect(page.locator('#properties .bulk-heading')).to_have_text('2 selected · 2 editable · 0 locked')
            print('Stale planar inspector rejected without losing selection', flush=True)

            page.locator('#scene3d-enable').check()
            for text in ('P=(0,0,0)', 'Q=(2,0,0)', 't=Slider(0,5,1,2)', 'u=Slider(0,6,1,3)'):
                enter(text)
            def spatial(name):
                return next(o for o in snap()['scene3d']['geometry'] if o['name'] == name)
            def geom(name):
                return page.locator(f'#objects-3d [data-spatial-id="{spatial(name)["id"]}"]')
            def slider(name):
                return page.locator(f'#objects-3d [data-slider="{name}"]')
            def sliders():
                return {s['name']:s for s in snap()['algebra']['sliders']}
            def selected(n):
                expect(page.locator('#objects-3d .object.selected')).to_have_count(n)
                if n > 1:
                    expect(page.locator('#properties .bulk-heading')).to_contain_text(f'{n} selected')
            geom('Q').click(); retain('Opacity')
            before = snap(); select_many([geom('P'), geom('Q')]); stale(.73)
            assert snap() == before, 'stale spatial inspector modified new bulk selection'
            selected(2)
            slider('t').click(); retain('Value')
            before = snap(); select_many([geom('Q'), slider('t')]); stale(4)
            assert snap() == before, 'stale slider editor modified mixed selection'
            selected(2)
            slider('t').click(); retain('Name')
            before = snap(); select_many([slider('u'), slider('t')]); stale('renamed')
            assert snap() == before, 'stale slider rename modified project'
            selected(2)
            print('Stale spatial geometry and slider inspectors rejected atomically', flush=True)

            # Slider selections have independent typed identities and no canvas appearance.
            select_many([slider('t'), slider('u')]); selected(2)
            expect(page.locator('#properties .style-opacity')).to_have_count(0)
            slider('t').click(modifiers=['Control']); selected(1)
            expect(field('Name')).to_have_value('u')
            slider('t').focus(); page.keyboard.press('Control+Enter'); selected(2)
            page.locator('#properties').get_by_role('button', name='Lock', exact=True).click()
            assert all(s['locked'] for s in sliders().values())
            slider('t').focus(); page.keyboard.press('Delete')
            assert set(sliders()) == {'t','u'}
            page.locator('#properties').get_by_role('button', name='Unlock', exact=True).click()
            assert not any(s['locked'] for s in sliders().values())
            select_many([geom('P'), slider('t'), slider('u')]); selected(3)
            before = snap()
            slider('u').focus(); page.keyboard.press('Control+d')
            assert set(sliders()) == {'t','u','t_copy1','u_copy1'}, 'clipboard operation omitted selected sliders'
            assert len(snap()['scene3d']['geometry']) == len(before['scene3d']['geometry']) + 1
            selected(3)
            page.locator('#undo').click(); assert snap() == before
            select_many([geom('P'), slider('t'), slider('u')]); selected(3)
            slider('u').focus(); page.keyboard.press('Delete')
            assert not sliders() and len(snap()['scene3d']['geometry']) == 1
            entry = json.loads(page.evaluate('(key)=>localStorage.getItem(key)', TRASH))[0]
            assert {s['name'] for s in entry['sliders']} == {'t','u'} and len(entry['geometry3d']) == 1
            page.locator('#undo').click(); assert snap() == before
            page.locator('#redo').click(); assert not sliders()
            page.locator('#trash-items button').first.evaluate('e=>e.click()')
            assert set(sliders()) == {'t','u'} and len(snap()['scene3d']['geometry']) == 2
            print('Multiple spatial sliders: pointer/keyboard toggles, lock/unlock, deletion, history and trash passed', flush=True)

            enter('R=(t,0,0)')
            select_many([slider('t'), slider('u')]); selected(2)
            before = snap(); slider('u').focus(); page.keyboard.press('Delete')
            assert snap() == before, 'dependent slider deletion partially modified project'
            selected(2)
            # Dimension switch keeps only the primary shared slider; no hidden 3D bulk target.
            page.locator('#scene3d-enable').uncheck()
            expect(page.locator('#objects [data-slider].selected')).to_have_count(1)
            expect(field('Name')).to_have_value('u')
            # Single planar keyboard deletion must use the same dependency-safe slider path.
            page.locator('#objects [data-slider="u"]').focus(); page.keyboard.press('Delete')
            assert set(sliders()) == {'t'}
            page.locator('#undo').click(); assert set(sliders()) == {'t','u'}
            print('Cross-dimensional selection reset, dependency rejection and planar keyboard deletion passed', flush=True)

            def slider2d(name):
                return page.locator(f'#objects [data-slider="{name}"]')
            def selected2d(n):
                expect(page.locator('#objects .object.selected')).to_have_count(n)
                if n > 1:
                    expect(page.locator('#properties .bulk-heading')).to_contain_text(f'{n} selected')
            select_many([slider2d('t'), slider2d('u')]); selected2d(2)
            expect(field('Color')).to_have_count(1)
            expect(field('Width')).to_have_count(0)
            edit('Opacity', .6)
            assert all(s['opacity'] == .6 for s in sliders().values())
            field('Color').fill('#234567'); field('Color').dispatch_event('change')
            assert all(s['color'] == '#234567' for s in sliders().values())
            page.locator('#properties').get_by_role('button', name='Lock', exact=True).click()
            assert all(s['locked'] for s in sliders().values())
            page.locator('#properties').get_by_role('button', name='Unlock', exact=True).click()
            assert not any(s['locked'] for s in sliders().values())
            slider2d('t').click(modifiers=['Control']); selected2d(1)
            slider2d('t').focus(); page.keyboard.press('Control+Enter'); selected2d(2)
            slider2d('u').click(); retain('Value')
            before = snap(); select_many([slider2d('t'), slider2d('u')]); stale(5)
            assert snap() == before; selected2d(2)
            # Selection through either family must retain the other family's IDs.
            select_many([slider2d('t'), row('T')]); selected2d(2)
            before = snap(); row('T').focus(); page.keyboard.press('Delete')
            assert snap() == before, 'spatial dependent must block entire planar mixed deletion'
            selected2d(2)
            print('Planar multiple-slider selection, shared bulk appearance, locking and dependency rejection passed', flush=True)

            for text in ('v=Slider(0,5,1,2)', 'W=(v,3)', 'X=(u,4)'):
                enter(text)
            select_many([row('T'), slider2d('u'), slider2d('v')]); selected2d(3)
            edit('Opacity', .42)
            assert planar('T')['style']['opacity'] == .42
            assert all(sliders()[n]['opacity'] == .42 for n in ('u','v'))
            assert sliders()['t']['opacity'] == .6
            before = snap(); slider2d('v').focus(); page.keyboard.press('Control+d')
            assert set(sliders()) == {'t','u','v','u_copy1','v_copy1'}, 'mixed planar clipboard omitted sliders'
            copies=snap()['objects'][len(before['objects']):]
            assert len(copies) == 3 and copies[-1]['type'] == 'segment'
            assert set(copies[-1]['refs']) == {o['id'] for o in copies[:2]}
            selected2d(3)
            expect(page.locator('#toast')).to_have_text('Duplicated selected objects and sliders.')
            page.locator('#undo').click(); assert snap() == before
            select_many([row('T'), slider2d('u'), slider2d('v')]); selected2d(3)
            slider2d('v').focus(); page.keyboard.press('Delete')
            assert set(sliders()) == {'t'}
            assert not {'T','W','X'} & {o['name'] for o in snap()['objects']}
            assert snap()['scene3d'] == before['scene3d']
            entry = json.loads(page.evaluate('(key)=>localStorage.getItem(key)', TRASH))[0]
            assert {s['name'] for s in entry['sliders']} == {'u','v'}
            assert {o['name'] for o in entry['objects']} == {'T','W','X'}
            page.locator('#undo').click(); assert snap() == before
            page.locator('#redo').click(); assert set(sliders()) == {'t'}
            page.locator('#trash-items button').first.evaluate('e=>e.click()')
            assert set(sliders()) == {'t','u','v'} and {'T','W','X'} <= {o['name'] for o in snap()['objects']}
            # Implicit products must participate in inherited locks and deletion.
            enter('k=Slider(0,5,1,2)')
            page.locator('#plot-mode').select_option('function')
            page.locator('#command').fill('2k+xk')
            page.locator('#command').press('Enter')
            plot = next(o for o in snap()['objects'] if o.get('expr') == '2k+xk')
            lock(slider2d('k'))
            row(plot['name']).click()
            expect(field('Opacity')).to_have_attribute('readonly', '')
            before = snap()
            slider2d('k').click(); slider2d('k').focus(); page.keyboard.press('Delete')
            assert snap() == before, 'locked implicit dependency deleted'
            lock(slider2d('k'))
            assert not sliders()['k']['locked']
            before = snap()
            slider2d('k').click(); slider2d('k').focus(); page.keyboard.press('Delete')
            assert 'k' not in sliders() and not any(o['id'] == plot['id'] for o in snap()['objects'])
            page.locator('#undo').click(); assert snap() == before
            print('Implicit multiplication: inherited lock, atomic deletion and undo passed', flush=True)
            assert not errors, errors
            print('PASS Planar mixed geometry/sliders: compatible appearance, independent clipboard duplication, atomic deletion, undo/redo and trash passed', flush=True)
        finally:
            browser.close()

if __name__ == '__main__':
    run()
