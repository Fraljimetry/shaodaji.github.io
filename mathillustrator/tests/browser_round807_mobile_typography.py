"""Rendered spatial typography at mobile viewport sizes; not physical-device evidence."""
import json
import os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900}, device_scale_factor=2)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('dialog', lambda d: d.accept())
        html = inline_html(legacy_search_expanded=False, expose_state=True)
        hook = 'window.__round36Snapshot=()=>JSON.stringify(doc);'
        assert html.count(hook) == 1
        page.set_content(html.replace(hook, hook+'window.__typographyFrameReady=()=>!frame&&!sceneRenderPending&&spatialFrameCurrent();',1), wait_until='load')
        page.locator('#scene3d-enable').check()
        doc = json.loads(page.evaluate('window.__round36Snapshot()'))
        fixtures = [
            ('a',[0,0,0],'θ'), ('b',[1e-7,0,0],'B'),
            ('c',[0,2,0],'α_1'), ('d',[0,-2,0],'点 B'),
        ]
        doc['scene3d']['geometry'] = [dict(id=i,type='point',xyz=p,name=n,showLabel=i!='b') for i,p,n in fixtures]+[dict(id='m',type='distanceMeasurement',refs=['a','b'],name='d')]
        page.locator('#open-file').set_input_files({'name':'mobile-typography.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
        original_geometry = json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry']
        expected = {'[data-geometry3d-label="a"]':('θ','italic'), '[data-geometry3d-label="c"]':('α_1','normal'), '[data-geometry3d-label="d"]':('点 B','normal'), 'text[data-geometry3d-measurement="m"]':('d: 1 × 10⁻⁷',None)}
        for w,h in [(1440,900),(390,844),(844,390),(320,640),(390,844)]:
            page.set_viewport_size({'width':w,'height':h})
            page.evaluate('document.fonts.ready')
            page.wait_for_function('window.__typographyFrameReady?.()===true')
            for selector,(content,style) in expected.items():
                metrics=page.evaluate('''selector=>{const e=document.querySelector(selector);if(!e||!e.isConnected)return null;const b=e.getBBox(),v=e.ownerSVGElement.viewBox.baseVal;return {connected:e.isConnected,text:e.textContent,style:getComputedStyle(e).fontStyle,x:b.x,y:b.y,w:b.width,h:b.height,vw:v.width,vh:v.height,chars:Array.from({length:e.getNumberOfChars()},(_,i)=>e.getExtentOfChar(i).width),baseline:Array.from(e.children,t=>t.getStartPositionOfChar(0).y-e.getStartPositionOfChar(0).y)}}''',selector)
                assert metrics['connected'] and metrics['text']==content and metrics['w']>0 and metrics['h']>0,metrics
                assert all(x>0 for x in metrics['chars']),metrics
                assert metrics['x']>=-1 and metrics['y']>=-1 and metrics['x']+metrics['w']<=metrics['vw']+1 and metrics['y']+metrics['h']<=metrics['vh']+1,metrics
                if style: assert metrics['style']==style,metrics
                else: assert len(metrics['baseline'])==3 and all(abs(y)<.01 for y in metrics['baseline']),metrics
                print(w,h,content,round(metrics['w'],2),round(metrics['h'],2),flush=True)
            if w==320 and os.getenv('MI_TYPOGRAPHY_SCREENSHOT'):
                page.screenshot(path=os.environ['MI_TYPOGRAPHY_SCREENSHOT'])
        assert json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry']==original_geometry, 'geometry changed during resize'
        assert not errors,errors
        print('PASS: mobile spatial typography character extents, baselines and viewport containment')
    finally:
        browser.close()
