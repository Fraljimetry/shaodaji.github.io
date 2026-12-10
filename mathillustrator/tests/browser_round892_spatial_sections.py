"""Shared spatial disclosure, typography and independent ordering."""
from playwright.sync_api import sync_playwright
from browser_smoke import launch_portable_browser
from browser_round45_3d_trash_storage import html

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(html({}), wait_until='load')
        planar = page.locator('#construction-tools > .geometry-subgroup')
        spatial = page.locator('#geometry3d-palette > .geometry-subgroup')
        page.wait_for_function("document.querySelectorAll('#geometry3d-palette .section-toggle').length === 8")
        order = lambda loc: loc.evaluate_all('(es)=>es.map(e=>e.dataset.geometryGroup)')
        planar_order = order(planar)
        font = lambda loc: loc.evaluate('(e)=>getComputedStyle(e).fontSize')
        planar_font = font(planar.first.locator('.section-toggle'))
        page.locator('#scene3d-enable').evaluate("e=>{e.checked=true;e.dispatchEvent(new Event('change'))}")
        assert font(spatial.first.locator('.section-toggle')) == planar_font
        assert float(planar_font[:-2]) < float(font(page.locator('#spatial-geometry-tools > h3 .section-toggle'))[:-2])
        before = order(spatial)
        assert [x.removeprefix('▾').strip() for x in spatial.locator('.section-toggle').all_text_contents()] == ['Points & Vectors','Lines','Planes','Shapes & Surfaces','Solids','Intersections','Measurements','Transformations']
        for tool, label in {'circle':'Circle','parallelThrough':'Parallel line','perpendicularThrough':'Perpendicular line','normalPlane':'Normal line','bisectorPlane':'Bisector plane','translatedPoint':'Translation','rotatedPoint':'Rotation','reflectedPoint':'Plane reflection','axialReflection':'Line reflection','pointReflection':'Point reflection','dilatedPoint':'Dilation','crossSection':'Section'}.items():
            assert page.locator(f'[data-spatial-tool="{tool}"]').get_attribute('aria-label') == label, tool
        assert spatial.nth(0).locator('[data-spatial-tool="perpendicularFoot"]').count() == 1
        assert spatial.nth(3).locator('[data-spatial-tool="circumsphere"]').count() == 1
        counts = [group.locator("[data-spatial-tool]").count() for group in spatial.all()]
        assert counts == [5,6,6,5,6,3,6,6], counts
        assert all(n % 3 != 1 for n in counts)
        assert spatial.nth(0).locator('[data-spatial-tool="arrow"]').count() == 1
        assert spatial.nth(2).locator('[data-spatial-tool="normalPlane"]').count() == 1
        section = spatial.nth(1)
        section_id = section.get_attribute('data-section-id')
        section.locator('.section-toggle').click()
        assert section.locator('.section-body').is_hidden()
        section.locator('.section-drag-handle').press('Alt+ArrowUp')
        assert order(spatial) == [before[1], before[0], *before[2:]]
        assert order(planar) == planar_order
        prefs = page.evaluate("JSON.parse(localStorage.getItem('mathillustrator-layout-v1'))")
        assert prefs['spatialGeometryGroups'] == order(spatial)
        assert prefs['geometryGroups'] == planar_order
        assert prefs['collapsed'][section_id] is True
        page.locator('#ui-language').select_option('zh')
        assert spatial.first.locator('.section-toggle').get_attribute('aria-expanded') == 'false'
        assert not errors, errors
        print('Shared subsection typography, collapse, keyboard ordering, independent preferences and language switching verified')
        print('PASS', flush=True)
    finally:
        browser.close()
