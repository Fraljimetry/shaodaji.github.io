"""Verify refined spatial glyphs and consistent plane projection."""
import re
import math
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        page.set_content(inline_html(), wait_until="load")
        page.locator('#scene3d-enable').check()

        axial = page.locator('[data-spatial-tool="axialReflection"] svg path').first.get_attribute('d')
        assert axial == 'M12 2V22M4 12H20', axial

        pyramid = page.locator('[data-spatial-tool="pyramid"] svg path').first.get_attribute('d')
        assert pyramid == 'M4 17L9 12L20 16L15 21ZM12 2L4 17M12 2L9 12M12 2L20 16M12 2L15 21', pyramid

        # All horizontal plane outlines have identical projected inclination.
        def faces(tool):
            paths = page.locator(f'[data-spatial-tool="{tool}"] svg path').evaluate_all(
                "paths => paths.map(p => p.getAttribute('d'))")
            return [tuple(map(float, m)) for d in paths for m in re.findall(
                r'M(-?[\d.]+) (-?[\d.]+)L(-?[\d.]+) (-?[\d.]+)H(-?[\d.]+)L(-?[\d.]+) (-?[\d.]+)Z', d)]
        for tool, count in [('plane',1), ('normalPlane',1), ('parallelPlane',2),
                            ('perpendicularPlane',1), ('tangentPlane',1), ('bisectorPlane',1), ('reflectedPoint',1),
                            ('linePlaneAngleMeasurement',1), ('surfaceAreaMeasurement',1),
                            ('intersectionCurve',1), ('crossSection',3)]:
            outlines = faces(tool)
            assert len(outlines) == count, (tool, outlines)
            for x,y,u,v,r,q,b in outlines:
                assert y == b and math.isclose(u-x, .3*(y-v)) and math.isclose(r-q,u-x), (tool,outlines)
        reflection = page.locator('[data-spatial-tool="reflectedPoint"] svg')
        bisector = page.locator('[data-spatial-tool="bisectorPlane"] svg')
        assert faces('reflectedPoint') == faces('bisectorPlane')
        assert reflection.locator('path').count() == 1
        assert reflection.locator('path').get_attribute('d') == 'M1 17L4 7H23L20 17ZM12 2V22'
        assert bisector.locator('path').get_attribute('d') == 'M1 17L4 7H23L20 17ZM12 2V22M9.5 9.5H14.5M9.5 14.5H14.5'
        for svg in (reflection, bisector):
            assert svg.locator('[stroke-dasharray]').count() == 0
            assert svg.locator('circle').evaluate_all('cs=>cs.map(c=>[+c.getAttribute("cx"),+c.getAttribute("cy"),+c.getAttribute("r"),c.getAttribute("fill"),c.getAttribute("stroke")])') == [[12,2,2.8,'currentColor','none'],[12,22,2.8,'currentColor','none']]
        top, extended, section = faces('crossSection')
        assert extended[0] < section[0] and extended[1] > section[1]
        assert extended[3] < section[3] and extended[4] > section[4]
        assert extended[2] < section[2] and extended[5] > section[5]
        assert all(math.isclose(section[i], top[i]+(7 if i in (1,3,6) else 0)) for i in range(7))
        assert page.locator('[data-spatial-tool="crossSection"] svg path[stroke-dasharray]').count() == 0
        section_svg = page.locator('[data-spatial-tool="crossSection"] svg')
        assert section_svg.locator('path').count() == 3
        assert float(section_svg.locator('path').last.get_attribute('fill-opacity')) >= .35
        assert float(section_svg.locator('path').last.get_attribute('stroke-width')) >= 1.6
        bounds = section_svg.evaluate('(s)=>{const b=s.getBBox();return [b.x,b.y,b.width,b.height]}')
        assert bounds[0] >= -1 and bounds[1] >= 0 and bounds[2] >= 24 and bounds[0]+bounds[2]<=25 and bounds[1]+bounds[3]<=24, bounds
        print('Round 828 glyph refinements and aligned plane projections verified')
    finally:
        browser.close()
