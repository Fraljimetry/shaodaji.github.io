"""Check actual measurement captions and value alignment in narrow inspectors."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        count=0
        for spatial in (False,True):
            p=browser.new_page(viewport={'width':1440,'height':900})
            p.set_default_timeout(6000)
            errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
            p.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
            if spatial:p.locator('#scene3d-enable').check()
            entry=p.locator('#unified-algebra-input')
            for s in (('A=(0,0,0)','B=(2,0,0)','S=Sphere(A,B)') if spatial else ('A=(0,0)','B=(2,0)','S=Circle(A,B)')):
                entry.fill(s);entry.press('Enter')
            doc=json.loads(p.evaluate('window.__round36Snapshot()'))
            obj=next(o for o in (doc['scene3d']['geometry'] if spatial else doc['objects']) if o.get('name')=='S')
            p.locator(f'[data-spatial-id="{obj["id"]}"]' if spatial else f'#objects [data-id="{obj["id"]}"]').click()
            for lang in ('en','zh'):
                p.locator('#ui-language').select_option(lang,force=True)
                for width in (180,240,320):
                    p.locator('.workspace').evaluate('(e,w)=>e.style.setProperty("--mi-left-width",w+"px")',width)
                    result=p.locator('#properties').evaluate('''e=>{const rows=[...e.querySelectorAll('.measurement-field')];return rows.map(r=>{const v=r.querySelector('input'), b=v.getBoundingClientRect(), rr=r.getBoundingClientRect(), text=r.firstChild, range=document.createRange();range.selectNodeContents(text);const fragments=[...range.getClientRects()];return {label:r.dataset.propertyLabel,caption:text.textContent, inputX:b.x,inputWidth:b.width, right:b.right, rowRight:rr.right, overlap:fragments.some(f=>f.right>b.left+1&&f.bottom>b.top+1&&f.top<b.bottom-1), overflow:fragments.some(f=>f.right>rr.right+1), readonly:v.readOnly}})}''')
                    print(spatial,lang,width,result,flush=True)
                    assert result and all(r['readonly'] for r in result)
                    assert all(abs(r['right']-r['rowRight'])<=1 and not r['overlap'] and not r['overflow'] for r in result),(spatial,lang,width,result)
                    count+=1
            assert not errors,errors
            p.close()
        print('PASS',count,'measurement configurations')
    finally:browser.close()
