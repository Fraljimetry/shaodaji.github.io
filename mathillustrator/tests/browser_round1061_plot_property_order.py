"""All plotting modes have dedicated inputs, no redundant construction Expression."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

CASES = [
    [('function', ['x']), ('parametric', ['cos(t)', 'sin(t)']), ('implicit', ['x=1']), ('vectorField', ['x', 'y']), ('domainColoring', ['z'])],
    [('surface3d', ['x+y']), ('parametricCurve3d', ['cos(t)', 'sin(t)', 't/3']), ('parametric3d', ['u', 'v', '0']), ('implicit3d', ['x*x+y*y+z*z-1']), ('vector3d', ['x','y','z']), ('domain3d', ['z'])],
]
with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(10000)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
        state = lambda: json.loads(page.evaluate('window.__round36Snapshot()'))
        props = page.locator('#properties')
        labels = lambda: props.locator('[data-property-label]').evaluate_all('(es)=>es.map(e=>e.dataset.propertyLabel)')
        for three, cases in enumerate(CASES):
            if three: page.locator('#scene3d-enable').check()
            assert page.locator('#plot-mode option').evaluate_all('(es)=>es.map(e=>e.value)') == [mode for mode,_ in cases]
            for mode, expr in cases:
                page.locator('#plot-mode').select_option(mode)
                for selector,value in zip(('#command','#command-y','#command-z'),expr): page.locator(selector).fill(value)
                page.locator('#command').press('Enter')
                obj = (state()['scene3d']['plots'] if three else state()['objects'])[-1]
                row = page.locator(f'#objects-3d [data-plot3d="{obj["id"]}"] .object-label' if three else f'#objects [data-id="{obj["id"]}"]')
                row.click()
                order = labels()
                assert order[:3] == ['Name','Label format','Label'], (mode,order)
                assert 'Expression' not in order and not props.locator('.construction-expression-editor').count(), (mode,order)
                if three and mode != 'domain3d':
                    palette = props.locator('[data-property-label="Color scheme"] select')
                    assert palette.count() == 1 and palette.is_disabled(), (mode, order)
                    props.locator('[data-property-label="Color range"] input').check()
                    assert palette.is_enabled(), mode
                    palette.select_option('grayscale')
                    props.locator('[data-property-label="Color range"] input').uncheck()
                    assert palette.is_disabled() and palette.input_value() == 'grayscale', mode
                if mode in ('parametricCurve3d','vector3d'):
                    assert order.index('Region inequality') < order.index('Line style') < order.index('Stroke'), order
                    props.locator('[data-property-label="Line style"] select').select_option('dashed')
                    assert state()['scene3d']['plots'][-1]['linePattern']=='dashed'
                print(mode, 'verified', flush=True)
            entry = page.locator('#unified-algebra-input')
            entry.fill('B=(1,2,3)' if three else 'A=(1,2)');entry.press('Enter')
            point = (state()['scene3d']['geometry'] if three else state()['objects'])[-1]
            page.locator(f'[data-spatial-id="{point["id"]}"] .object-label' if three else f'#objects [data-id="{point["id"]}"]').click()
            assert props.locator('.construction-expression-editor').count()==1, labels()
        assert not errors, errors
    finally: browser.close()
