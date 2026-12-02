"""Pinch zoom via Chromium's touch input pipeline at an iPad-sized viewport."""
import json, os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, cmd


def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get('MATHILLUSTRATOR_CHROMIUM', '/usr/bin/chromium'), args=['--no-sandbox'])
        page = browser.new_page(viewport={'width': 820, 'height': 1180}, has_touch=True, is_mobile=True)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(inline_html(expose_state=True), wait_until='load')
        state = lambda: json.loads(page.evaluate('window.__round36Snapshot()'))
        session = page.context.new_cdp_session(page)
        box = page.locator('#drawing').bounding_box()
        x, y = box['x'] + box['width']/2, box['y'] + box['height']/2

        def touch(kind, points):
            session.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [dict(x=a, y=b, id=i) for i, a, b in points]})
            page.wait_for_timeout(60)

        def pinch(a, b):
            touch('touchStart', [(1, x-a, y)])
            touch('touchStart', [(1, x-a, y), (2, x+a, y)])
            touch('touchMove', [(1, x-b, y), (2, x+b, y)])
            touch('touchEnd', [(1, x-b, y)])
            touch('touchEnd', [])

        page.locator('#left-collapse').tap()
        cmd(page, 'A=(1,0)')
        page.locator('#left-collapse').tap()
        page.locator('#right-collapse').tap()
        page.locator('[data-tool-choice="point"]').tap()
        page.locator('#right-collapse').tap()
        circle = page.locator('#drawing circle[data-id="o1"]')
        center = lambda: float(circle.get_attribute('cx'))
        initial = center()
        pinch(35, 70)
        assert abs(center() - (initial + 48)) < 2, (initial, center())
        assert len(state()['objects']) == 1
        pinch(70, 35)
        assert abs(center() - initial) < 2
        assert len(state()['objects']) == 1
        print('PASS 2D pinch in/out, centered anchor and no ghost points')
        touch('touchStart', [(3, x, y+80)])
        touch('touchEnd', [])
        assert len(state()['objects']) == 2
        print('PASS single touch resumes')
        page.locator('#right-collapse').tap()
        page.locator('#scene3d-enable').check()
        page.locator('#right-collapse').tap()
        options = lambda: state()['scene3d']['options']
        original = options()
        pinch(35, 70)
        assert abs(options()['zoom'] - original['zoom']*2) < .02, options()
        assert options()['yaw'] == original['yaw'] and options()['pitch'] == original['pitch']
        pinch(70, 35)
        assert abs(options()['zoom'] - original['zoom']) < .02
        print('PASS 3D pinch in/out without rotation')
        assert not errors, errors
        browser.close()


if __name__ == '__main__':
    run()
