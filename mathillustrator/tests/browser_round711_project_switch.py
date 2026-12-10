"""Browser conflict replacement with active spatial animation; storage is an isolated double."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_chromium
with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.evaluate("""() => {const bag=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>bag.get(k)??null,setItem:(k,v)=>bag.set(k,String(v)),removeItem:k=>bag.delete(k)}});} """)
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        def state():return json.loads(page.evaluate('window.__round36Snapshot()'))
        page.locator('#scene3d-enable').check()
        for s in ['t=Slider(-2,2,1,1)','P=(t,0,0)']:
            a=page.locator('#unified-algebra-input');a.fill(s);a.press('Enter')
        replacement=state();replacement['algebra']['sliders'][0]['value']=0
        page.locator('#objects-3d [data-slider="t"] .algebra-entry-label').click()
        page.get_by_role('button',name='Play slider t').click()
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).algebra.sliders[0].value!==1")
        page.evaluate('''payload=>{const k='mathillustrator-project-v1',old=localStorage.getItem(k);localStorage.setItem(k,payload);window.dispatchEvent(new StorageEvent('storage',{key:k,oldValue:old,newValue:payload}));}''',json.dumps(replacement))
        expect(page.locator('#conflict-banner')).to_be_visible()
        page.locator('#conflict-load').click()
        expect(page.locator('#conflict-banner')).to_be_hidden()
        expect(page.get_by_role('button',name='Play slider t')).to_be_visible()
        page.wait_for_timeout(750)
        assert state()['algebra']['sliders'][0]['value']==0
        expect(page.locator('#undo')).to_be_disabled();expect(page.locator('#redo')).to_be_disabled()
        assert json.loads(page.evaluate("localStorage.getItem('mathillustrator-project-v1')"))==replacement
        assert not errors,errors
        print('PASS: R711 Chromium: external project replacement stops old playback, clears history and preserves saved state')
    finally:browser.close()
