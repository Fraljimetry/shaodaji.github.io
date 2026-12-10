"""Keyboard deletion shares guarded menu lifecycle; survivors remain selected."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import launch_portable_browser
from browser_round45_3d_trash_storage import html
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(html({}),wait_until='load')
        page.locator('#scene3d-enable').check()
        snap=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        root=page.locator('#objects-3d')
        entry=page.locator('#unified-algebra-input')
        for expression in ['A=(1,2,3)','B=(2,3,4)','t=Slider(0,10,1,7)']:
            entry.fill(expression);entry.press('Enter')
        assert len(snap()['scene3d']['geometry'])==2,snap()['scene3d']
        a,b=[root.locator(f'[data-spatial-id="{o["id"]}"]') for o in snap()['scene3d']['geometry']]
        a.click();b.click(modifiers=['Shift']);expect(a).to_have_class('object selected');expect(b).to_have_class('object selected')
        a.locator('.object-menu-toggle').click();page.locator('#object-action-menu [data-action=delete]').click()
        expect(a).to_have_count(0);expect(b).to_have_class('object selected')
        slider=root.locator('[data-slider="t"]');slider.click();slider.locator('.object-menu-toggle').click();page.locator('#object-action-menu [data-action=lock]').click();slider.focus();slider.press('Delete');expect(slider).to_have_count(1)
        slider.locator('.object-menu-toggle').click();page.locator('#object-action-menu [data-action=lock]').click();slider.focus();slider.press('Delete');expect(slider).to_have_count(0)
        page.locator('#plot-mode').select_option('implicit3d');page.locator('#command').fill('x^2+y^2+z^2=3');page.locator('#command-form button').click()
        plot=root.locator('[data-plot3d]');expect(plot).to_have_count(1);plot.click();plot.locator('.object-menu-toggle').click();page.locator('#object-action-menu [data-action=lock]').click();plot.focus();plot.press('Delete');expect(plot).to_have_count(1)
        plot.locator('.object-menu-toggle').click();page.locator('#object-action-menu [data-action=lock]').click();plot.focus();plot.press('Delete');expect(plot).to_have_count(0)
        expect(page.locator('#trash-count')).to_have_text('3');page.locator('#trash-items button').first.evaluate('e=>e.click()');expect(plot).to_have_count(1)
        assert not errors,errors
        print('Spatial selection survival, locked slider/plot keyboard protection, deletion and plot restoration verified')
        print('PASS', flush=True)
    finally:browser.close()
