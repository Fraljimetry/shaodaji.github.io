"""Interrupted touch gestures and camera lifecycle on tablet Chromium."""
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
        touch('touchStart', [(1, x-35, y)])
        touch('touchStart', [(1, x-35, y), (2, x+35, y)])
        touch('touchMove', [(1, x-70, y), (2, x+70, y)])
        assert center() > initial+20
        touch('touchCancel', [])
        assert abs(center()-initial)<2, (center(),initial)
        print('PASS cancelled 2D pinch restores view')
        touch('touchStart', [(1, x-35, y)])
        touch('touchStart', [(1, x-35, y), (2, x+35, y)])
        touch('touchStart', [(1, x-35, y), (2, x+35, y), (3, x, y+80)])
        touch('touchEnd', [(3, x, y+80)])
        touch('touchMove', [(1, x-70, y), (2, x+70, y)])
        assert center()>initial+20, (center(),initial)
        touch('touchEnd', [])
        assert len(state()['objects'])==1
        print('PASS three-finger interruption resumes pinch without ghost points')
        page.locator('#right-collapse').tap()
        page.locator('#scene3d-enable').check()
        page.locator('#right-collapse').tap()
        options=lambda: state()['scene3d']['options']
        original=options()
        touch('touchStart', [(1,x,y)])
        touch('touchMove', [(1,x+100,y+40)])
        assert options()['yaw']!=original['yaw']
        page.evaluate("window.dispatchEvent(new Event('blur'))")
        assert options()['yaw']==original['yaw'] and options()['pitch']==original['pitch']
        touch('touchEnd', [])
        touch('touchStart', [(2,x,y)])
        touch('touchMove', [(2,x+50,y)])
        touch('touchEnd', [])
        assert options()['yaw']!=original['yaw']
        print('PASS blur rolls back orbit and subsequent orbit works')
        original=options()
        touch('touchStart', [(1,x-35,y)])
        touch('touchStart', [(1,x-35,y),(2,x+35,y)])
        touch('touchMove', [(1,x-70,y),(2,x+70,y)])
        assert options()['zoom']>original['zoom']
        touch('touchCancel', [])
        assert options()['zoom']==original['zoom']
        print('PASS cancelled 3D pinch restores zoom')
        assert not errors, errors
        browser.close()


if __name__ == '__main__':
    run()
