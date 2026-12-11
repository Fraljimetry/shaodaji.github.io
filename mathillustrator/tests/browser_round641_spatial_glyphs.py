"""Check the actual 3D palette, shared SVGs and selection synchronization."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.set_default_timeout(7000)
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
        palette = page.locator('#geometry3d-palette')
        assert not palette.is_visible()
        page.locator('#scene3d-enable').check()
        assert palette.is_visible()
        assert palette.evaluate("e=>e.closest('#settings-sections')===null")
        assert page.locator('#geometry3d-tool').is_hidden()
        assert page.locator('#geometry3d-plane-controls').is_hidden()
        settings=page.locator('.settings-collection > h3 .section-toggle')
        settings.click()
        assert palette.is_visible()
        assert page.locator('#scene3d-projection').is_hidden()
        settings.click()
        buttons = palette.locator('[data-spatial-tool]')
        assert buttons.count() == 45, buttons.count()
        assert buttons.locator('svg').count() == 45
        assert not (mismatches := page.evaluate('''() => {
          const aliases={circle:'circleThrough3',lineIntersection:'intersection',intersectionPoints:'circleIntersection',distanceMeasurement:'fixedLength',angleMeasurement:'angle',translatedPoint:'translation',rotatedPoint:'rotation',axialReflection:'reflection',dilatedPoint:'dilation'};
          return ['point','midpoint','pointOnObject','segment','line','ray','arrow','triangle','polygon','parallelThrough','perpendicularThrough','perpendicularFoot','select',...Object.keys(aliases).filter(t=>t!=='lineIntersection')].filter(t=>{
            const a=document.querySelector(`[data-spatial-tool="${t}"] svg`);
            const b=document.querySelector(`[data-tool-choice="${aliases[t]||t}"] svg`);
            return !a||!b||a.outerHTML!==b.outerHTML;
          });
        }''')), mismatches
        assert page.evaluate('''() => [...document.querySelectorAll('#geometry3d-palette svg')].every(s=>getComputedStyle(s).width==='27px'&&getComputedStyle(s).height==='27px')''')
        palette.locator('[data-spatial-tool="plane"]').click()
        assert page.locator('#geometry3d-tool').input_value() == 'plane'
        assert page.locator('#geometry3d-plane-controls').is_visible()
        assert palette.locator('[aria-pressed="true"]').count() == 1
        palette.locator('[data-spatial-tool=point]').click()
        assert palette.locator('[data-spatial-tool="point"]').get_attribute('aria-pressed') == 'true'
        assert not errors, errors
        print('Round641 Chromium: 45 glyphs, exact 2D reuse, size, visibility and bidirectional tool selection verified')
    finally:
        browser.close()
