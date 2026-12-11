"""Rendered shared Plotting grid contract, in both dimensions and languages."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        for width in (1440, 768, 390, 320):
            page = browser.new_page(viewport={'width': width, 'height': 900})
            errors = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.set_content(inline_html(legacy_search_expanded=False), wait_until='load', timeout=45000)
            if width < 700:
                page.locator('#right-collapse').click()
            panel_modes = ('default', 'narrow', 'wide') if width == 1440 else ('default',)
            for panel_mode in panel_modes:
                if panel_mode != 'default':
                    handle = page.locator('#right-resizer')
                    handle.focus()
                    handle.press('Home' if panel_mode == 'narrow' else 'End')
                    panel_width = page.locator('.rightpanel').bounding_box()['width']
                    assert panel_width <= 200 if panel_mode == 'narrow' else panel_width >= 450, (panel_mode, panel_width)
                for language in ('en', 'zh'):
                    page.locator('#ui-language').select_option(language, force=True)
                    for spatial, ids in ((False, ['plot-quality','plot-budget','implicit-grid']), (True, ['scene3d-quality','scene3d-detail','scene3d-opacity'])):
                        toggle = page.locator('#scene3d-enable')
                        if toggle.is_checked() != spatial:
                            toggle.click(timeout=5000)
                        assert toggle.is_checked() == spatial, (width, panel_mode, language, spatial)
                        # Translated accessible names must never change grid topology.
                        for group, expected_ids in (('snap', ['snap','snap-anchors','snap-objects']), ('show', ['grid','axes','show-labels']+(['scene3d-cube'] if spatial else []))):
                            container = page.locator(f'[data-settings-group="{group}"]')
                            assert container.evaluate("e=>getComputedStyle(e).display") == 'grid'
                            assert container.evaluate("e=>getComputedStyle(e).gridTemplateColumns.split(' ').length") == len(expected_ids)
                            controls = container.locator('input[type=checkbox]:visible')
                            assert controls.evaluate_all('es=>es.map(e=>e.id)') == expected_ids
                            boxes = [page.locator('#'+i).bounding_box() for i in expected_ids]
                            assert all(boxes), (width,panel_mode,language,spatial,group)
                            assert max(b['y'] for b in boxes)-min(b['y'] for b in boxes) <= 1, (width,panel_mode,language,group,boxes)
                            assert all(boxes[i+1]['x'] > boxes[i]['x']+boxes[i]['width'] for i in range(len(boxes)-1)), (group,boxes)
                            assert container.evaluate('(e)=>e.scrollWidth<=e.clientWidth+1'), (width,panel_mode,language,group)
                            name=container.get_attribute('aria-label')
                            assert name and (name in ('Snap','Show')) == (language=='en'), (language,group,name)
                        # The same compact field sizing rules apply beyond Plotting.
                        compact = page.locator('#settings-sections :is(.compact-settings-grid,.compact-numeric-grid):visible')
                        for i in range(compact.count()):
                            fields=compact.nth(i).locator('.field > :is(select,input):visible')
                            if fields.count()!=2:
                                continue
                            left,right=[fields.nth(j).bounding_box() for j in range(2)]
                            assert all((left,right)), (width,panel_mode,language)
                            assert abs(left['width']-right['width'])<=1 and abs(left['height']-right['height'])<=1, (width,panel_mode,language,left,right)
                            assert abs(left['y']+left['height']-right['y']-right['height'])<=1, (width,panel_mode,language,left,right)
                            assert left['x']+left['width']<=right['x'], (left,right)
                            if width<=700:
                                assert left['height']>=44 and right['height']>=44, (width,language,left,right)
                        detail = page.locator('#'+ids[0])
                        detail.wait_for(state='visible')
                        for focused in (False, True):
                            if focused:
                                detail.focus()
                            else:
                                detail.evaluate('(el)=>el.blur()')
                            d, a, b = [page.locator('#'+i).bounding_box() for i in ids]
                            assert all((d,a,b)), (width, language, spatial)
                            assert abs(d['x']-b['x']) <= 1 and abs(d['width']-b['width']) <= 1, (width,language,spatial,d,a,b)
                            assert abs(a['y']-b['y']) <= 1 and abs(d['height']-b['height']) <= 1, (width,language,spatial,d,a,b)
                            assert d['y']+d['height'] <= a['y'] and a['x']+a['width'] <= b['x'], (width,language,spatial,d,a,b)
                            if spatial:
                                checks = [page.locator('#'+i).locator('..') for i in ('scene3d-mesh','fast-3d-orbit','scene3d-fix-region')]
                                mesh, orbit, region = [c.bounding_box() for c in checks]
                                centers = [r['y'] + r['height']/2 for r in (mesh, orbit, region)]
                                assert max(centers)-min(centers) <= 1, (panel_mode, mesh, orbit, region)
                                assert max(mesh['width'], orbit['width'], region['width'])-min(mesh['width'], orbit['width'], region['width']) <= 1, (panel_mode, mesh, orbit, region)
                                assert mesh['x']+mesh['width'] <= orbit['x'] and orbit['x']+orbit['width'] <= region['x'], (panel_mode, mesh, orbit, region)
                                for check in checks:
                                    assert check.evaluate('(el)=>el.scrollWidth <= el.clientWidth+1'), (width, panel_mode, language, check.inner_text())
                            panel = page.locator('.rightpanel').bounding_box()
                            assert all(panel['x']-1 <= r['x'] and r['x']+r['width'] <= panel['x']+panel['width']+1 for r in (d,a,b)), (panel_mode, panel, d,a,b)
            assert not errors, errors
            page.close()
            print('PASS plotting alignment', width, flush=True)
    finally:
        browser.close()
