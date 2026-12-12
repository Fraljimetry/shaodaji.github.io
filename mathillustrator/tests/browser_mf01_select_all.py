"""Select all across active-dimension objects and independent slider clipboard."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser

def run():
    with sync_playwright() as pw:
        browser=launch_portable_browser(pw)
        try:
            page=browser.new_page(viewport={'width':1440,'height':900})
            errors=[]
            page.set_default_timeout(6000)
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
            state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
            def enter(s):
                field=page.locator('#unified-algebra-input');field.fill(s);field.press('Enter')
            def key(s):
                page.evaluate('document.activeElement.blur()');page.keyboard.press('Control+'+s)
            enter('k=Slider(0,5,1,2)');enter('A=(k,1)')
            before=state();key('a');expect(page.locator('#objects .object.selected')).to_have_count(2);assert state()==before
            page.locator('#scene3d-enable').check();enter('P=(k,0,0)')
            page.locator('#plot-mode').select_option('surface3d');page.locator('#command').fill('x+y');page.locator('#command-form button').click()
            before=state();assert len(before['scene3d']['plots'])==1
            key('a');expect(page.locator('#objects-3d .object.selected')).to_have_count(3);assert state()==before
            page.locator('#objects-3d [data-slider=k]').click();key('c');key('v');assert len(state()['algebra']['sliders'])==2
            key('z');assert state()==before
            page.locator('#objects-3d [data-slider=k]').click();key('d');assert len(state()['algebra']['sliders'])==2
            key('z');assert state()==before
            assert not errors,errors
            print('Select all in both dimensions; standalone spatial slider copy/paste/duplicate and undo verified')
        finally:browser.close()
if __name__=='__main__':run()
