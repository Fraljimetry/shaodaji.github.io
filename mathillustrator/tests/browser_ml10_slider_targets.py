"""Check real slider CSS against representative generated row and inspector markup."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import launch_chromium
css=(Path(__file__).resolve().parents[1]/'style.css').read_text()
with sync_playwright() as pw:
    browser=launch_chromium(pw)
    for width,height,touch in [(320,640,True),(390,844,True),(844,390,True),(1440,900,False)]:
        page=browser.new_page(viewport={'width':width,'height':height},has_touch=touch,is_mobile=touch)
        page.set_content('<meta name="viewport" content="width=device-width, initial-scale=1"><style>'+css+'</style><div class="objects" style="width:280px"><div class="object" data-slider="a"><button class="object-order-grip">::</button><span class="glyph">a</span><span class="object-label">a = 2</span><button class="slider-play-toggle">▶</button><button class="object-menu-toggle">...</button></div></div><div class="properties" style="width:280px"><div class="slider-property-track"><input class="slider-property-value-range" type="range"></div><div class="slider-range-grid"><label class="field">Minimum<input></label></div><div class="slider-playback-grid"><label class="field">Play mode<select><option>Periodic</option></select></label></div></div>',wait_until='domcontentloaded')
        for selector in ['.slider-play-toggle','.slider-property-value-range','.slider-range-grid input','.slider-playback-grid select']:
            b=page.locator(selector).bounding_box(); print(width,selector,b['width'],b['height'],flush=True)
            if touch: assert b['height']>=44,(width,selector,b)
            if touch and selector=='.slider-play-toggle': assert b['width']>=44
        if not touch: assert page.locator('.slider-play-toggle').bounding_box()['width']==24
        page.close()
    browser.close()
