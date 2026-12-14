"""Round 1218: compact header and canvas control bounds in emulated Chromium."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width':390,'height':844}, has_touch=True)
        page.set_content(inline_html(legacy_search_expanded=False), wait_until='load')
        page.locator('#right-collapse').tap()
        page.locator('#scene3d-enable').check()
        page.locator('#right-collapse').tap()
        for lang in ('en','zh'):
            page.locator('#ui-language').select_option(lang)
            for width in (320,336,345,360,375,385,386,390,414,430,700):
                page.set_viewport_size({'width':width,'height':844})
                page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
                result=page.evaluate('''()=>{const rect=e=>{const {x,y,width,height}=e.getBoundingClientRect();return {x,y,width,height}};return {header:[...document.querySelectorAll('.header-actions button,.header-language-control')].map(rect),stage:[...document.querySelectorAll('#left-collapse,#right-collapse,#auto-orbit,#zoom-out,#zoom-reset,#zoom-in,#fit')].map(rect)}}''')
                for group in result.values():
                    for i,a in enumerate(group):
                        assert a['width']>=43.9 and a['height']>=43.9 and a['x']>=-1 and a['x']+a['width']<=width+1,(width,lang,a)
                        for b in group[:i]:
                            assert min(a['x']+a['width'],b['x']+b['width'])-max(a['x'],b['x'])<=1 or min(a['y']+a['height'],b['y']+b['height'])-max(a['y'],b['y'])<=1,(width,lang,a,b)
                if width>=336:
                    assert len({round(a['y']) for a in result['header']})==2,(width,lang,result)
                    assert max(a['y'] for a in result['stage'])-min(a['y'] for a in result['stage'])<=2,(width,lang,result)
                print(f'OK {lang} {width}',flush=True)
    finally:
        browser.close()
