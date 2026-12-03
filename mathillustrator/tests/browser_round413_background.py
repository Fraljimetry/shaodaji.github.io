"""Black/white canvas toggle, theme independence and creation defaults."""
import json, os, io
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html

def run():
    html=inline_html(legacy_search_expanded=False,expose_state=True)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(headless=True,executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
        try:
            for theme in ('light','dark'):
                page=browser.new_page(viewport={'width':1440,'height':900})
                errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
                # The isolated inline fixture has no navigable origin in some sandboxes.
                seed='<script>Object.defineProperty(window,"localStorage",{value:(()=>{const m=new Map([["mathillustrator-ui-v1",JSON.stringify({theme:'+json.dumps(theme)+'})]]);return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)};})()});</script>'
                page.set_content(html.replace('<head>','<head>'+seed,1),wait_until='load')
                page.wait_for_function('typeof window.__round36Snapshot === "function"')
                state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
                bg='#000000' if theme=='dark' else '#ffffff'
                fg='#ffffff' if theme=='dark' else '#000000'
                def check_colors(bg,fg):
                    s=state()['settings'];assert (s['background'],s['stroke'],s['fill'])==(bg,fg,fg),s
                check_colors(bg,fg)
                # Compare the toggle with the original native color input in the
                # same CSS slot. Compare decoded pixels, not browser-specific hashes.
                def check_swatch(selector):
                    button=page.locator(selector)
                    for color in ('#ffffff','#000000'):
                        if state()['settings']['background']!=color:button.click()
                        button.evaluate("e=>e.blur()");page.mouse.move(0,0)
                        actual=Image.open(io.BytesIO(button.screenshot())).convert('RGB')
                        button.evaluate("(e,c)=>{const n=document.createElement('input');n.type='color';n.id='native-reference';n.value=c;e.after(n);e.style.display='none';}",color)
                        native=page.locator('#native-reference')
                        try:
                            expected=Image.open(io.BytesIO(native.screenshot())).convert('RGB')
                            assert actual.size==expected.size,(selector,theme,color,actual.size,expected.size)
                            assert ImageChops.difference(actual,expected).getbbox() is None,(selector,theme,color)
                        finally:native.evaluate('e=>{e.previousElementSibling.style.display="";e.remove()}')
                    if state()['settings']['background']!=bg:button.click()
                check_swatch('#background')
                page.locator('#scene3d-enable').check()
                check_swatch('#scene3d-background')
                page.locator('#scene3d-enable').uncheck()
                check_colors(bg,fg)
                page.locator('#drawing').focus()
                assert page.locator('#drawing').evaluate('e=>getComputedStyle(e).outlineStyle')=='none'
                page.locator('#background').click();check_colors(fg,bg)
                assert page.locator('html').get_attribute('data-theme')==theme
                page.locator('#theme').select_option('dark' if theme=='light' else 'light');check_colors(fg,bg)
                page.locator('#plot-mode').select_option('function')
                page.locator('#command').fill('x^2');page.locator('#command-form button').click()
                assert state()['objects'][-1]['style']['stroke']==bg
                page.locator('#scene3d-enable').check()
                assert page.locator('#scene3d-background').get_attribute('aria-pressed')==str(fg=='#000000').lower()
                page.locator('#plot-mode').select_option('surface3d');page.locator('#command').fill('x+y');page.locator('#command-form button').click()
                assert state()['scene3d']['plots'][-1]['color']==bg
                page.locator('#scene3d-background').click();check_colors(bg,fg)
                assert state()['scene3d']['plots'][-1]['color']==bg
                page.locator('#command').fill('x-y');page.locator('#command-form button').click()
                assert state()['scene3d']['plots'][-1]['color']==fg
                page.locator('#undo').click();assert len(state()['scene3d']['plots'])==1
                page.locator('#redo').click();assert len(state()['scene3d']['plots'])==2
                assert not errors,errors
                print('PASS',theme,'startup, toggle, focus, theme independence, 2D and 3D defaults, existing colors, undo/redo',flush=True)
                page.close()
        finally:browser.close()
if __name__=='__main__':run()
