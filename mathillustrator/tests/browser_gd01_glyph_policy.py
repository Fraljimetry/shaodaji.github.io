"""Approved GD01 glyph geometry and semantic opacity regression."""
import math
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium


def attributes(svg):
    return svg.locator('path,circle,ellipse').evaluate_all('els => els.map(e => Object.fromEntries([...e.attributes].map(a => [a.name,a.value])))')


def opacity(svg):
    return [float(e.get('opacity', 1)) for e in attributes(svg)]


with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.set_content(inline_html(), wait_until='load')
        def planar(name):
            return page.locator(f'[data-tool-choice="{name}"] svg').first
        def spatial(name):
            return page.locator(f'[data-spatial-tool="{name}"] svg').first
        foot = attributes(planar('perpendicularFoot'))
        through = attributes(planar('perpendicularThrough'))
        assert [{k:v for k,v in e.items() if k != 'opacity'} for e in foot] == [{k:v for k,v in e.items() if k != 'opacity'} for e in through]
        assert opacity(planar('perpendicularThrough')) == [.35,1,1,1,.35]
        assert 'M12 9H15V12' in planar('perpBisector').inner_html()
        h = attributes(planar('hyperbola'))
        assert len(h) == 3
        import re
        samples = re.findall(r'[ML]([\d.]+) ([\d.]+)', h[0]['d'])
        assert len(samples) == 202
        for x,y in samples:
            assert abs((float(x)-12)**2/9-(float(y)-12)**2/36-1) < 2e-6
        for focus,sign in zip(h[1:],[-1,1]):
            assert math.isclose(float(focus['cx']),12+sign*math.hypot(3,6))
            assert focus['cy'] == '12' and focus['r'] == '2.8'
            assert 'opacity' not in focus
        expected = {'translation':[.65,1,.65,.65,1,1], 'reflection':[.35,.65,.65,1], 'rotation':[.65,.35,.65,1], 'dilation':[.65,.35,.65,1], 'circleInversion':[.35,.65,1,.65]}
        bodies = {name:planar(name).inner_html() for name in ('perpendicularFoot','perpendicularThrough','hyperbola')}
        for name,values in expected.items():
            assert opacity(planar(name)) == values, name
            assert planar(name).locator('[stroke-dasharray]').count() == 0
            bodies[name] = planar(name).inner_html()
        page.locator('#scene3d-enable').check()
        for name in ('perpendicularFoot','perpendicularThrough','hyperbola'):
            assert spatial(name).inner_html() == bodies[name], name
        for name,alias in [('translatedPoint','translation'),('rotatedPoint','rotation'),('reflection','reflection'),('dilatedPoint','dilation')]:
            assert spatial(name).inner_html() == bodies[alias], name
        for name,values in {'invertedPoint':[.35,.35,.65,1,.65]}.items():
            assert opacity(spatial(name)) == values, name
            assert spatial(name).locator('[stroke-dasharray]').count() == 0
        normal = spatial('normalPlane').locator('path[stroke-width="2.5"]')
        assert normal.get_attribute('d') == 'M12 3V16.6'
        assert normal.evaluate('e => getComputedStyle(e).strokeLinecap') == 'round'
        print('GD01 geometry and role opacity verified')
    finally:
        browser.close()
