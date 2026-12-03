"""Mobile localization, themes, modal bounds and keyboard layout contract."""
import os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html


def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get('MATHILLUSTRATOR_CHROMIUM', '/usr/bin/chromium'), args=['--no-sandbox'])
        page = browser.new_page(viewport={'width': 320, 'height': 568}, has_touch=True, is_mobile=True)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(inline_html(), wait_until='load')
        for width, height in [(320,568),(568,320),(390,844),(844,390),(1366,1024)]:
            page.set_viewport_size({'width':width,'height':height})
            for lang in ['en','zh']:
                page.locator('#ui-language').select_option(lang)
                for theme in ['light','dark']:
                    page.evaluate("theme => {document.querySelector('#theme').value=theme;document.querySelector('#theme').dispatchEvent(new Event('change'))}", theme)
                    page.wait_for_timeout(80)
                    for opener, modal, closer in [('#export-open','#export-menu','#export-close'),('#tikzcd-open','.tex-panel','#tikzcd-close')]:
                        page.locator(opener).tap(timeout=3000)
                        box=page.locator(modal).bounding_box()
                        assert box and box['x']>=-1 and box['y']>=-1 and box['x']+box['width']<=width+1 and box['y']+box['height']<=height+1,(width,height,lang,theme,modal,box)
                        assert page.locator(modal).evaluate('e=>e.scrollWidth<=e.clientWidth+1'),(modal,width,lang,theme)
                        page.locator(closer).tap(timeout=3000)
                    print(f'PASS {width}x{height} {lang} {theme}',flush=True)
        page.set_viewport_size({'width':390,'height':844})
        page.locator('#tikzcd-open').tap()
        page.locator('#tikzcd-input').focus()
        page.evaluate("Object.defineProperty(window.visualViewport, 'height', {configurable:true,get:()=>320}); window.visualViewport.dispatchEvent(new Event('resize'))")
        assert page.evaluate("document.documentElement.style.getPropertyValue('--mi-visible-height')")=='320px'
        box=page.locator('.tex-panel').bounding_box()
        assert box['y']+box['height']<=321,box
        page.locator('#tikzcd-apply').scroll_into_view_if_needed()
        assert page.locator('#tikzcd-apply').bounding_box()['y']+44<=321
        assert not errors,errors
        print('PASS simulated keyboard layout contract',flush=True)
        browser.close()

if __name__=='__main__':
    run()
