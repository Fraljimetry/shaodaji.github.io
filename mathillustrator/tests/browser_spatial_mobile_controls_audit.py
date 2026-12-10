"""Spatial construction controls retain shared mobile touch sizes and alignment."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width':390,'height':844},has_touch=True,device_scale_factor=2)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#right-collapse').tap()
        page.locator('#scene3d-enable').check()
        page.locator('[data-spatial-tool=point]').click()
        for w,h in ((390,844),(320,640),(844,390)):
            page.set_viewport_size({'width':w,'height':h})
            for lang in ('en','zh'):
                page.locator('#ui-language').select_option(lang)
                fields=page.evaluate('''()=>['geometry3d-plane','geometry3d-offset'].map(id=>{const e=document.getElementById(id),r=e.getBoundingClientRect();return {width:r.width,height:r.height,top:r.top,font:parseFloat(getComputedStyle(e).fontSize)}})''')
                a,b=fields
                assert a['height']>=44 and b['height']>=44, (w,h,lang,fields)
                assert a['font']>=16 and b['font']>=16,(w,h,lang,fields)
                assert abs(a['width']-b['width'])<1 and abs(a['top']-b['top'])<1,(w,h,lang,fields)
        assert not errors,errors
        print('Spatial mobile controls: aligned 44px targets and 16px fonts at three viewports in English and Chinese')
    finally: browser.close()
