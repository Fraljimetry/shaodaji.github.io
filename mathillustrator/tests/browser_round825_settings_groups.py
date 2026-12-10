"""Shared Settings DOM, mode-specific grid state and new spatial appearance defaults."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True),wait_until='load')
        snap=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        ids=['grid','axes','snap','snap-step','default-stroke','default-opacity','default-width','point-size','export-scale','theme','background','export-transparent']
        for id in ids: page.locator('#'+id).evaluate('(e)=>e.dataset.sharedIdentity="original"')
        initial=snap()['settings']['grid']
        page.locator('#scene3d-enable').check()
        for id in ids:
            el=page.locator('#'+id)
            assert el.count()==1 and el.is_visible() and el.get_attribute('data-shared-identity')=='original',id
        page.locator('#grid').set_checked(not initial)
        assert snap()['scene3d']['options']['grid']==(not initial)
        assert snap()['settings']['grid']==initial
        for id,value in [('default-stroke','#2255aa'),('default-opacity','0.4'),('default-width','3'),('point-size','7')]:
            el=page.locator('#'+id);el.fill(value);el.dispatch_event('change')
        entry=page.locator('#unified-algebra-input')
        for expression in ['A=(1,2,3)','B=(2,3,4)','S=Segment(A,B)']:
            entry.fill(expression);entry.press('Enter')
        objects=snap()['scene3d']['geometry'];assert len(objects)==3,objects
        for o in objects:
            assert o['color']=='#2255aa' and o['opacity']==.4,o
            assert o.get('pointSize')==7 if o['type']=='point' else o.get('lineWidth')==3,o
        for w,h in ((1440,900),(390,844),(320,640),(844,390)):
            page.set_viewport_size({'width':w,'height':h})
            if not page.locator('#scene3d-projection').is_visible():page.locator('#right-collapse').click()
            for lang in ('en','zh'):
                page.locator('#ui-language').select_option(lang)
                assert page.locator('#scene3d-cube').is_visible()
                assert any(t in page.locator('#settings-3d h3').inner_text() for t in ('View','视图'))
                assert page.locator('#settings-sections > section:visible').evaluate_all('gs=>gs.every(g=>g.scrollWidth<=g.clientWidth+1)'),(w,lang)
        page.locator('#scene3d-enable').uncheck()
        assert page.locator('#grid').is_checked()==initial
        assert not page.locator('#settings-3d').is_visible()
        assert not errors,errors
        print('PASS shared Settings DOM, independent grid state, new appearance defaults, bilingual responsive containment', flush=True)
    finally:browser.close()
