"""Real keyboard mixed clipboard, independent sliders, cut, undo and redo."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser

def run():
    with sync_playwright() as pw:
        browser = launch_portable_browser(pw)
        try:
            page = browser.new_page(viewport={'width':1440,'height':900})
            errors=[]; page.on('pageerror',lambda e: errors.append(str(e)))
            page.set_default_timeout(6000)
            page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
            def state(): return json.loads(page.evaluate('window.__round36Snapshot()'))
            def enter(text):
                field=page.locator('#unified-algebra-input');field.fill(text);field.press('Enter')
            def key(text):
                page.evaluate('document.activeElement.blur()');page.keyboard.press('Control+'+text)
            def slider(name,spatial=False): return page.locator(f'#{"objects-3d" if spatial else "objects"} [data-slider="{name}"]')
            def point(name): return page.locator('#objects [data-id="'+next(o['id'] for o in state()['objects'] if o['name']==name)+'"]')
            def sliders():return {s['name']:s for s in state()['algebra']['sliders']}
            def choose(a,b): a.click();b.click(modifiers=['Control']);b.focus()
            enter('k=Slider(0,5,1,2)');enter('A=(k,1)')
            choose(point('A'),slider('k'));before=state();key('c');key('v')
            assert set(sliders())=={'k','k_copy1'}
            assert state()['objects'][-1]['xyExpr']==['k_copy1','1']
            expect(page.locator('#objects .object.selected')).to_have_count(2)
            key('z');assert state()==before
            key('y');assert set(sliders())=={'k','k_copy1'}
            # Cut a slider and its dependent point as one transaction.
            slider('k_copy1').click();key('x');assert set(sliders())=={'k'} and len(state()['objects'])==1
            key('v');assert set(sliders())=={'k','k_copy1_copy1'} and state()['objects'][-1]['xyExpr']==['k_copy1_copy1','1']
            page.locator('#scene3d-enable').check()
            enter('P=(k,0,0)');p=page.locator('#objects-3d [data-spatial-id="g1"]');choose(p,slider('k',True));before=state();key('d')
            assert 'k_copy2' in sliders() and len(state()['scene3d']['geometry'])==2,(sliders(),state()['scene3d']['geometry'],page.locator('#toast').text_content())
            assert state()['scene3d']['geometry'][-1]['xyzExpr']==['k_copy2','0','0']
            expect(page.locator('#objects-3d .object.selected')).to_have_count(2)
            key('z');assert state()==before
            choose(p,slider('k',True));key('c');key('v');assert len(state()['scene3d']['geometry'])==2
            # Cross-dimensional dependent cut remains atomic and unsupported.
            page.locator('#scene3d-enable').uncheck();slider('k').click();before=state();key('x');assert state()==before
            assert not errors,errors
            print('PASS: mixed slider clipboard, 2D cut/undo/redo, 3D copy/duplicate and cross-dimensional protection')
        finally: browser.close()
if __name__=='__main__':run()
