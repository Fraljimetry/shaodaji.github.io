"""Real application: explicit whole-shape appearance survives both creation paths."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.set_default_timeout(7000)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('dialog', lambda d: d.accept())
        page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
        page.locator('#scene3d-enable').check()
        def snapshot(): return json.loads(page.evaluate('window.__round36Snapshot()'))
        def objects(): return snapshot()['scene3d']['geometry']
        def tool(name): page.locator('#geometry3d-tool').select_option(name, force=True)
        def point(id):
            loc = page.locator(f'[data-geometry3d-point="{id}"]')
            loc.wait_for(state='attached')
            b = loc.bounding_box()
            return b['x'] + b['width']/2, b['y'] + b['height']/2
        box = page.locator('#drawing').bounding_box()
        x, y = box['x'] + box['width']/2, box['y'] + box['height']/2
        tool('segment'); page.mouse.click(x-80, y); page.mouse.click(x+80, y)
        tool('point'); page.mouse.click(x, y-90)
        saved = snapshot()
        original = saved['scene3d']['geometry'][2]
        assert original['type'] == 'segment', original
        style = {'color': '#123456', 'lineWidth': 3.5, 'opacity': .45, 'linePattern': 'dotted'}
        original.update(style)
        page.locator('#open-file').set_input_files({'name': 'appearance.json', 'mimeType': 'application/json', 'buffer': json.dumps(saved).encode()})
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry[2].color === '#123456'")
        assert objects()[2] == original, (objects()[2], original)
        a, b, c = point('g1'), point('g2'), point('g4')
        mid = tuple((u+v)/2 for u,v in zip(a,b))
        tool('dilatedPoint'); page.locator('#geometry3d-parameter').fill('2')
        page.mouse.click(*mid); page.mouse.click(*c)
        pointer = objects()[-1]
        assert pointer['transform'] == 'dilatedPoint', pointer
        assert {k: pointer[k] for k in style} == style, pointer
        algebra = page.locator('#unified-algebra-input')
        algebra.fill('Copy= Dilate(g3,g4,amount=3)'); algebra.press('Enter')
        programmed = objects()[-1]
        assert programmed['name'] == 'Copy' and programmed['transform'] == 'dilatedPoint', programmed
        assert {k: programmed[k] for k in style} == style, programmed
        page.locator('#undo').click(); assert objects()[-1] == pointer
        page.locator('#redo').click(); assert objects()[-1] == programmed
        assert not errors, errors
        print('PASS: toolbar and Algebra transforms preserve color, width, opacity and pattern; undo/redo retained appearance')
    finally:
        browser.close()
