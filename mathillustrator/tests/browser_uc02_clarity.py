"""Disabled-control explanations and bounded inspector text in Chromium."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(expose_state=True),wait_until='load')
        for spatial in (False,True):
            page.locator('#scene3d-enable').set_checked(spatial)
            for lang in ('en','zh','en'):
                page.locator('#ui-language').select_option(lang)
                page.locator('#export-width').fill('640');page.locator('#export-width').dispatch_event('change')
                assert page.locator('#export-scale').is_disabled()
                assert page.locator('#export-scale').get_attribute('title')==('将位图宽度设为 0 后即可选择分辨率。' if lang=='zh' else 'Set Raster width to 0 to choose Resolution.')
                page.locator('#export-region').select_option('viewport')
                assert page.locator('#export-padding').is_disabled()
                assert page.locator('#export-padding').get_attribute('title')==('在图像范围中选择内容，即可设置裁剪边距。' if lang=='zh' else 'Choose Content under Image bounds to enable Crop padding.')
                page.locator('#export-region').select_option('content')
                assert page.locator('#export-padding').is_enabled() and not page.locator('#export-padding').get_attribute('title')
                page.locator('#export-width').fill('0');page.locator('#export-width').dispatch_event('change')
                assert page.locator('#export-scale').is_enabled() and not page.locator('#export-scale').get_attribute('title')
                page.locator('#export-open').click()
                b=page.locator('#export-options button').filter(has_text='tikz-cd')
                assert b.is_disabled() and b.get_attribute('title')
                if spatial: assert b.get_attribute('title')==('tikz-cd 仅适用于二维。' if lang=='zh' else 'tikz-cd is available only in 2D.')
                page.locator('#export-close').click()
        # Long unbroken text must wrap inside the existing properties width.
        for width in (320,240,180):
            result=page.evaluate('''w=>{const host=document.createElement('div');host.style.cssText=`position:fixed;width:${w}px;top:0;left:0`;document.body.append(host);const note=document.createElement('p');note.className='subtle lock-explanation';note.textContent='Locked by '+ 'A'.repeat(150);host.append(note);const head=document.createElement('div');head.className='bulk-heading';head.textContent='99999 selected · 99999 editable · 99999 locked';host.append(head);const ok=[note,head].every(e=>e.scrollWidth<=e.clientWidth);host.remove();return ok}''',width)
            assert result,width
        assert not errors,errors
        print('UC02_PASS: bilingual disabled controls in 2D/3D; long inspector text at 180/240/320px; no page errors')
    finally:browser.close()
