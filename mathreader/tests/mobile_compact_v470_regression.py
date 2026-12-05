"""Real Chromium shell geometry; no PDF.js or physical-device claim."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'regression_tools'))
from p0_browser import inline_shell_browser

def run():
    n=0
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
        for w,h in [(320,568),(360,640),(393,660),(430,740),(768,1024),(852,393)]:
            ctx=browser.new_context(viewport={'width':w,'height':h},is_mobile=True,has_touch=True)
            page=ctx.new_page();inline_shell_browser(page,ROOT,None)
            for lang in ['en','zh']:
                if lang=='zh': page.locator('#language-button').click()
                for theme in ['light','dark']:
                    if theme=='dark': page.locator('#theme-button').click()
                    assert page.locator('#reader-toolbar').bounding_box()['height']<=50;n+=1
                    assert not page.locator('#prev-page').is_visible();n+=1
                    assert not page.locator('.drop-hint').is_visible();n+=1
                    assert not page.locator('.welcome-features').is_visible();n+=1
                    b=page.locator('#welcome-open').bounding_box();assert b['height']>=44 and b['y']+b['height']<=h;n+=1
                    for ident in ['mobile-left-toggle','mobile-right-toggle','theme-button']:
                        b=page.locator('#'+ident).bounding_box();assert b['width']>=44 and b['height']>=44 and b['x']+b['width']<=w+1;n+=1
                    page.evaluate("document.querySelector('#welcome').classList.add('is-hidden')")
                    assert page.locator('#prev-page').is_visible() and page.locator('#zoom-in').is_visible();n+=1
                    page.evaluate("document.querySelector('#welcome').classList.remove('is-hidden')")
                    if theme=='dark': page.locator('#theme-button').click()
            ctx.close()
        browser.close()
    print(f'{n} compact mobile assertions passed')
if __name__=='__main__':run()
