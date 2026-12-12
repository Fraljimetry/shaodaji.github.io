"""Consolidated toolbar ordering, disclosure migration and localization."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import launch_portable_browser
from browser_round45_3d_trash_storage import html
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        legacy={'geometryRegistryVersion':4,'spatialGeometryGroups':['segment','point','distanceMeasurement','solid-measurements'],'collapsed':{'spatial-geometry-segment':True}}
        page.set_content(html({'mathillustrator-layout-v1':json.dumps(legacy)}),wait_until='load')
        page.locator('#scene3d-enable').check()
        spatial=page.locator('#geometry3d-palette > .geometry-subgroup')
        order=spatial.evaluate_all('(es)=>es.map(e=>e.dataset.geometryGroup)')
        assert order[:4]==['segment','parallelThrough','point','distanceMeasurement'],order
        for group in ['segment','parallelThrough']:
            assert page.locator(f'[data-section-id="spatial-geometry-{group}"] .section-toggle').get_attribute('aria-expanded')=='false'
        for dim,selector,button in [('2D','#construction-tools','[data-tool-choice]'),('3D','#geometry3d-palette','[data-spatial-tool]')]:
            counts=[g.locator(button).count() for g in page.locator(selector+' > .geometry-subgroup').all()]
            assert all(n>=2 and n%3!=1 for n in counts),(dim,counts)
        assert page.locator('[data-section-id="spatial-geometry-distanceMeasurement"] [data-spatial-tool]').count()==3
        page.locator('#ui-language').select_option('zh')
        assert '线、向量与角' in page.locator('[data-section-id="spatial-geometry-segment"] .section-toggle').inner_text()
        assert not errors,errors
        print('Consolidated layout, legacy disclosure/order migration and Chinese localization verified')
    finally:browser.close()
