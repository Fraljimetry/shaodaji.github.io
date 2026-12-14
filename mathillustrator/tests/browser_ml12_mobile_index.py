"""Round 1218: real documentation markup with local assets inlined, no HTTP."""
from pathlib import Path
import re
from playwright.sync_api import sync_playwright
from browser_smoke import launch_portable_browser
ROOT=Path(__file__).resolve().parents[1]

def markup(name):
    html=(ROOT/name).read_text(encoding='utf8')
    html=re.sub(r'<link rel="stylesheet" href="(docs/reference/[^"?]+)(?:\?[^" ]*)?">',lambda m:'<style>'+(ROOT/m[1]).read_text(encoding='utf8')+'</style>',html)
    return re.sub(r'<script src="(docs/reference/[^"?]+)(?:\?[^" ]*)?"></script>',lambda m:'<script>'+(ROOT/m[1]).read_text(encoding='utf8')+'</script>',html)

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    page=browser.new_page(has_touch=True,viewport={'width':390,'height':844})
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    count=0
    for name in ('geometry-reference.html','user-guide.html'):
        for width,height in ((320,640),(390,844),(844,390),(1440,900)):
            page.set_viewport_size({'width':width,'height':height})
            page.set_content(markup(name));page.add_style_tag(content='html{scroll-behavior:auto!important}')
            for lang in ('en','zh'):
                if page.locator('html').get_attribute('data-lang')!=lang:page.locator('#lang-switch').click()
                button=page.locator('.mobile-index-toggle');content=page.locator('.mobile-index-content')
                if width<=900:
                    assert button.is_visible() and not content.is_visible()
                    assert page.locator('main').bounding_box()['y']<200
                    assert button.bounding_box()['height']>=44
                    button.tap();assert content.is_visible() and button.get_attribute('aria-expanded')=='true'
                    link=content.locator('a[href^="#"]').last
                    anchor=link.get_attribute('href');link.tap()
                    assert not content.is_visible() and button.get_attribute('aria-expanded')=='false'
                    assert page.evaluate('location.hash')==anchor
                    assert page.locator(anchor).is_visible()
                    page.evaluate('scrollTo(0,0)');button.tap();button.press('Escape');content.wait_for(state='hidden')
                    page.set_viewport_size({'width':1440,'height':900});content.wait_for(state='visible');button.wait_for(state='hidden')
                    page.set_viewport_size({'width':width,'height':height});content.wait_for(state='hidden')
                else:
                    assert content.is_visible() and not button.is_visible()
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
                count+=1;print(f'PASS {name} {width}x{height} {lang}',flush=True)
    assert not errors,errors
    browser.close()
    print(f'{count} cases passed',flush=True)
