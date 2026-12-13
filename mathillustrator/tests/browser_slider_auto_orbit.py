"""Both activation orders must advance the camera and slider concurrently."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        for slider_first in (True, False):
            page = browser.new_page(viewport={'width': 1440, 'height': 900})
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.set_content(inline_html(expose_state=True), wait_until='load')
            page.locator('#scene3d-enable').check()
            box = page.locator('#unified-algebra-input')
            box.fill('a = Slider(0, 100, 0.01, 1, 1, periodic)')
            box.press('Enter')
            play = page.locator('#objects-3d [data-slider="a"] .slider-play-toggle')
            orbit = page.locator('#auto-orbit')
            def state():
                doc = json.loads(page.evaluate('window.__round36Snapshot()'))
                return [doc['scene3d']['options']['yaw'], doc['algebra']['sliders'][0]['value']]
            first, second = (play, orbit) if slider_first else (orbit, play)
            first.click()
            page.wait_for_timeout(250)
            second.click()
            before = state()
            page.wait_for_function('''([yaw, value]) => {
                const d = JSON.parse(window.__round36Snapshot());
                return Math.abs((d.scene3d.options.yaw-yaw+540)%360-180)>1 &&
                    d.algebra.sliders[0].value !== value;
            }''', arg=before, timeout=5000)
            assert orbit.get_attribute('aria-pressed') == 'true'
            assert play.get_attribute('aria-label') == 'Pause slider a'
            orbit.click()
            stopped = state()
            page.wait_for_timeout(350)
            assert state()[0] == stopped[0] and state()[1] != stopped[1]
            play.click()
            assert not errors, errors
            page.close()
            print(f'slider_first={slider_first}: PASS', flush=True)
    finally:
        browser.close()
