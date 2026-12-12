"""Fast portable layout matrix; browser emulation, not physical-device testing."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

SIZES = [(320,568),(390,844),(430,932),(568,320),(844,390),(932,430),(768,1024),(1024,768)]
with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width':390,'height':844}, has_touch=True)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False), wait_until='load')
        for spatial in (False, True):
            if spatial:
                page.locator('#right-collapse').tap()
                page.locator('#scene3d-enable').check()
                page.locator('#right-collapse').tap()
            for lang in ('en','zh'):
                page.locator('#ui-language').select_option(lang)
                for w,h in SIZES:
                    page.set_viewport_size({'width':w,'height':h})
                    page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
                    result = page.evaluate('''spatial=>{const selectors=['#left-collapse','#right-collapse','#zoom-out','#zoom-reset','#zoom-in','#fit',...(spatial?['#auto-orbit']:[])];const rect=s=>{const {x,y,width,height}=document.querySelector(s).getBoundingClientRect();return {x,y,width,height}};return {canvas:rect('#drawing'),controls:selectors.map(rect),overflow:document.documentElement.scrollWidth>innerWidth+1}}''',spatial)
                    c = result['canvas']
                    assert abs(c['width']-w)<=1 and c['height']>120 and c['y']+c['height']<=h+1,(spatial,lang,w,h,result)
                    assert not result['overflow'],(spatial,lang,w,h,result)
                    for b in result['controls']:
                        assert b['width']>=43.9 and b['height']>=43.9 and b['x']>=-1 and b['x']+b['width']<=w+1 and b['y']>=-1 and b['y']+b['height']<=h+1,(spatial,lang,w,h,b)
                    page.locator('#right-collapse').tap()
                    glyphs = page.evaluate("""spatial=>{
                        const root=document.querySelector(spatial?'#geometry3d-palette':'#construction-tools');
                        return [...root.querySelectorAll('button.tool')].filter(b=>b.getClientRects().length).map(b=>{
                            const r=b.getBoundingClientRect(), s=b.querySelector('svg')?.getBoundingClientRect();
                            return {name:b.getAttribute('aria-label'), width:r.width,height:r.height,
                                glyph:s&&{width:s.width,height:s.height},
                                contained:!!s&&s.left>=r.left-1&&s.right<=r.right+1&&s.top>=r.top-1&&s.bottom<=r.bottom+1};
                        });
                    }""",spatial)
                    assert glyphs,(spatial,lang,w,h,'No visible geometry tools')
                    for g in glyphs:
                        assert g['width']>=43.9 and g['height']>=43.9 and g['contained'] and g['glyph']['width']>=26.9 and g['glyph']['height']>=26.9,(spatial,lang,w,h,g)
                    page.locator('#right-collapse').tap()
                    print(f'OK {spatial=} {lang=} {w}x{h} glyphs={len(glyphs)}',flush=True)
        assert not errors,errors
    finally:
        browser.close()
