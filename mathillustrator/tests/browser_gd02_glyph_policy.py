"""GD02: approved hidden edges and auxiliary opacity, shared Bézier."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.set_content(inline_html(), wait_until='load')
        def glyph(name, spatial=False):
            attr = 'data-spatial-tool' if spatial else 'data-tool-choice'
            return page.locator(f'[{attr}="{name}"] svg').first
        def attrs(svg):
            return svg.locator('path,circle').evaluate_all('els => els.map(e => Object.fromEntries([...e.attributes].map(a => [a.name,a.value])))')
        bezier = attrs(glyph('bezier'))
        assert bezier[0]['d'] == 'M3 19C5 4 19 4 21 19'
        assert [(e['cx'],e['cy'],e['r'],float(e.get('opacity',1))) for e in bezier[1:]] == [('3','19','2.8',1),('5','4','2.8',.35),('19','4','2.8',.35),('21','19','2.8',1)]
        slope = attrs(glyph('slopeMeasurement'))
        assert [e['d'] for e in slope] == ['M2 21L22 3','M2 21H22V3','M17 21V16H22']
        assert [float(e.get('opacity',1)) for e in slope] == [1,.35,.35]
        assert slope[1]['stroke-dasharray'] == '2.5 2'
        page.locator('#scene3d-enable').check()
        assert attrs(glyph('bezier',True)) == bezier
        solid = attrs(glyph('regularSolid',True))
        assert solid == [{'d':'M12 1L9 10L12 23M1 12L9 10L23 12','opacity':'.35'},{'d':'M12 1L1 12L12 23L23 12ZM12 1L15 14L12 23M1 12L15 14L23 12'}]
        assert attrs(glyph('prism',True)) == [{'d':'M2 17H22','opacity':'.35'},{'d':'M2 4H22L12 10ZM2 4V17L12 23L22 17V4M12 10V23'}]
        print('GD02 glyph geometry and opacity verified')
    finally:
        browser.close()
