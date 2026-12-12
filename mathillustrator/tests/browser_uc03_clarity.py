"""Bilingual reasons for disabled plot and slider controls."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        p=browser.new_page(viewport={'width':1440,'height':900})
        p.set_default_timeout(6000)
        errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
        p.set_content(inline_html(expose_state=True),wait_until='load')
        p.locator('#plot-mode').select_option('implicit')
        p.locator('#command').fill('x=1');p.locator('#command').press('Enter')
        props=p.locator('#properties')
        scheme=props.locator('[data-property-label="Color scheme"]')
        resolution=props.locator('[data-property-label="Resolution"]')
        for lang in ('en','zh','en'):
            p.locator('#ui-language').select_option(lang)
            expected='请先启用色彩渐变。' if lang=='zh' else 'Enable Color range first.'
            assert scheme.locator('select').is_disabled() and scheme.get_attribute('title')==expected
            assert resolution.locator('input').is_disabled() and resolution.get_attribute('title')==expected
        props.locator('.style-color-range input').check()
        assert scheme.locator('select').is_enabled() and resolution.locator('input').is_enabled()
        assert props.locator('[data-property-label="Fill"]').get_attribute('title')=='This color scheme uses automatic colors.'
        props.locator('.style-color-range input').uncheck()
        entry=p.locator('#unified-algebra-input');entry.fill('a = Slider(0, 10, 1, 2)');entry.press('Enter')
        row=p.locator('#objects [data-slider="a"]');play=row.locator('.slider-play-toggle')
        row.locator('.object-menu-toggle').click();p.locator('#object-action-menu [data-action="lock"]').click()
        for lang in ('en','zh','en'):
            p.locator('#ui-language').select_option(lang)
            assert play.is_disabled() and play.get_attribute('title')==('请先解锁滑块再播放。' if lang=='zh' else 'Unlock the slider to play it.'), (lang,play.is_disabled(),play.get_attribute('title'))
        assert not errors,errors
        print('UC03_PASS: bilingual plot and locked-slider reasons; range toggle; no page errors')
    finally:browser.close()
