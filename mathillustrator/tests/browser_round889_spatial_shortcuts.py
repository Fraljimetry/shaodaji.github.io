"""Equivalent spatial keyboard tools and protected text input."""
from playwright.sync_api import sync_playwright, expect
from browser_smoke import launch_portable_browser
from browser_round45_3d_trash_storage import html
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(html({}),wait_until='load')
        page.locator('#scene3d-enable').check()
        canvas=page.locator('#drawing')
        canvas.evaluate("e=>{e.setAttribute('tabindex','0');e.focus()}")
        mode=page.locator('#geometry3d-tool')
        for key,tool in [('p','point'),('s','segment'),('l','line'),('a','arrow'),('c','circle'),('h','camera'),('v','select')]:
            canvas.press(key)
            expect(mode).to_have_value(tool)
            expect(page.locator(f'[data-spatial-tool="{tool}"]')).to_have_attribute('aria-pressed','true')
        canvas.press('h')
        canvas.press('Escape')
        expect(mode).to_have_value('select')
        expect(page.locator('[data-spatial-tool=select]')).to_have_attribute('aria-pressed','true')
        canvas.press('r')
        expect(mode).to_have_value('select')
        entry=page.locator('#unified-algebra-input')
        entry.fill('')
        entry.press('p')
        expect(entry).to_have_value('p')
        expect(mode).to_have_value('select')
        assert not errors,errors
        print('Spatial shortcut routing and text input protection verified')
        print('PASS', flush=True)
    finally:browser.close()
