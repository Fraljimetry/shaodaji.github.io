"""Check visible-edge glyphs and 2D-style background layout at real browser sizes."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        page.set_content(inline_html(),wait_until='load')
        page.locator('#scene3d-enable').check()
        def glyph(name):
            return page.locator(f'[data-spatial-tool="{name}"] svg')
        assert glyph('cone').locator('ellipse').count()==0
        assert glyph('cone').locator('path').get_attribute('d').endswith('M3 19A9 3 0 0 0 21 19')
        assert glyph('pyramid').locator('path').get_attribute('d')=='M4 17L9 12L20 16L15 21ZM12 2L4 17M12 2L9 12M12 2L20 16M12 2L15 21'
        assert glyph('axialReflection').locator('path').get_attribute('d').endswith('M17.8 8.8L21 12L24.2 8.8')
        assert glyph('planeSphereCircle').locator('circle').get_attribute('r')=='9'
        assert page.locator('#settings-3d .checks-3d input').evaluate_all('es=>es.map(e=>e.id)')==['scene3d-grid','scene3d-axes','scene3d-cube','scene3d-mesh']
        for w,h in ((1440,900),(390,844),(320,640),(844,390)):
            page.set_viewport_size({'width':w,'height':h})
            if not page.locator('#scene3d-projection').is_visible():
                page.locator('#right-collapse').click()
            for lang in ('en','zh'):
                page.locator('#ui-language').select_option(lang)
                result=page.locator('#scene3d-background').evaluate('''b=>{const r=b.closest('.background-transparent-row'), c=r.querySelector('.check'), a=b.getBoundingClientRect(), z=c.getBoundingClientRect();return {width:a.width,height:a.height,grid:getComputedStyle(r).display,overlap:a.right>z.left+1,aligned:Math.abs((a.top+a.bottom-z.top-z.bottom)/2)<3,swatch:getComputedStyle(b,'::before').backgroundColor,fit:r.scrollWidth<=r.clientWidth+1}}''')
                assert result['width']==39 and result['grid']=='grid' and not result['overlap'] and result['aligned'] and result['fit'],(w,lang,result)
        print('Round 827 glyph and background layout checks completed')
    finally:
        browser.close()
