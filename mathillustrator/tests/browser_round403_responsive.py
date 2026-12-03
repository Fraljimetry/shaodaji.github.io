"""Responsive drawer geometry, actual touch controls and orientation transitions."""
import os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html


def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get('MATHILLUSTRATOR_CHROMIUM', '/usr/bin/chromium'), args=['--no-sandbox'])
        page = browser.new_page(viewport={'width': 820, 'height': 1180}, has_touch=True, is_mobile=True)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(inline_html(), wait_until='load')
        def canvas():
            return page.locator('#drawing').bounding_box()
        def settle():
            page.wait_for_timeout(160)
        def tap(selector):
            page.locator(selector).tap()
            settle()
        for width, height in [(320,780),(390,844),(600,820),(701,820),(820,1180),(844,390),(1024,768),(1180,820)]:
            page.set_viewport_size({'width':width,'height':height})
            settle()
            b = canvas()
            assert abs(b['width']-(width)) <= 1, (width, b)
            assert b['height'] > 180, (width, height, b)
            for selector in ['#export-open','#save','#left-collapse','#right-collapse']:
                r=page.locator(selector).bounding_box()
                assert r and r['x']>=0 and r['x']+r['width']<=width+1, (width, selector, r)
            for side in ['left','right']:
                tap(f'#{side}-collapse')
                assert page.locator('body').evaluate(f"el => el.classList.contains('mobile-{side}-open')")
                assert canvas()==b, (width, side, b, canvas())
                tap(f'#{side}-collapse')
                assert canvas()==b
            print(f'PASS {width}x{height}: canvas {b["width"]}x{b["height"]}, drawer toggles, toolbar', flush=True)
        tap('#right-collapse')
        page.locator('#scene3d-enable').check()
        tap('#right-collapse')
        tap('#left-collapse')
        page.locator('#command').fill('sin(x)*cos(y)')
        page.locator('#command-form button').tap()
        tap('#left-collapse')
        assert page.locator('#auto-orbit').is_visible()
        tap('#zoom-in')
        tap('#export-open')
        with page.expect_download() as download:
            page.get_by_role('button',name='SVG',exact=True).tap()
        assert b'<svg' in download.value.path().read_bytes()
        print('PASS 3D creation, zoom and SVG export from touch drawers', flush=True)
        tap('#left-collapse')
        page.set_viewport_size({'width':1366,'height':1024})
        settle()
        assert page.locator('body').evaluate("el => el.classList.contains('mobile-left-open')")
        assert page.locator('#command').is_visible() and not page.locator('#scene3d-enable').is_visible()
        assert abs(canvas()['width']-1366)<=1
        tap('#left-collapse')
        page.set_viewport_size({'width':820,'height':1180})
        settle()
        assert abs(canvas()['width']-820)<=1
        assert not errors, errors
        print('PASS large touch tablet and orientation transition', flush=True)
        desktop = browser.new_page(viewport={'width':1100,'height':800})
        desktop.set_content(inline_html(), wait_until='load')
        assert desktop.locator('#command').is_visible() and desktop.locator('#scene3d-enable').is_visible()
        print('PASS desktop mouse layout at 1100px', flush=True)
        browser.close()


if __name__=='__main__':
    run()
