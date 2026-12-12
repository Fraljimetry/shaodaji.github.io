"""Live read-only measurements in both dimensions, including degenerate recovery."""
import json, math
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        for spatial in (False,True):
            page=browser.new_page(viewport={'width':1440,'height':900})
            page.set_default_timeout(8000)
            errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            page.set_content(inline_html(expose_state=True),wait_until='load')
            if spatial:page.locator('#scene3d-enable').check()
            entry=page.locator('#unified-algebra-input')
            def enter(s):entry.fill(s);entry.press('Enter')
            def snapshot():return json.loads(page.evaluate('window.__round36Snapshot()'))
            enter('t=Slider(0,4,1,2,0.5,periodic)')
            enter('A=(0,0,0)' if spatial else 'A=(0,0)')
            enter('B=(t,0,0)' if spatial else 'B=(t,0)')
            enter('S=Sphere(A,B)' if spatial else 'S=Circle(A,B)')
            enter('V=Vector(A,B)')
            def select(name):
                doc=snapshot();items=doc['scene3d']['geometry'] if spatial else doc['objects'];obj=next(o for o in items if o.get('name')==name)
                page.locator(f'[data-spatial-id="{obj["id"]}"]' if spatial else f'#objects .object[data-id="{obj["id"]}"]').click()
            def field(label):return page.locator(f'#properties [data-property-label="{label}"] input')
            def check(label,value):
                f=field(label);assert f.get_attribute('readonly') is not None
                assert math.isclose(float(f.input_value()),value,rel_tol=1e-6,abs_tol=1e-6),(label,f.input_value(),value)
            select('S');check('Radius (units)',2);check('Diameter (units)',4)
            select('V');check('Δx',2);check('Δy',0)
            if spatial:check('Δz',0)
            # Playback exercises retained Properties controls, including the zero-radius frame.
            select('S');play=page.locator(('#objects-3d' if spatial else '#objects')+' [data-slider="t"] .slider-play-toggle')
            play.click();page.locator('#properties [data-property-label="Name"] input').focus()
            observed=page.evaluate('''async()=>{const seen={};for(let i=0;i<240;i++){await new Promise(requestAnimationFrame);const t=JSON.parse(window.__round36Snapshot()).algebra.sliders.find(s=>s.name==='t').value;const v=document.querySelector('#properties [data-property-label="Diameter (units)"] input')?.value;seen[t]=v;if(Object.hasOwn(seen,0)&&Object.hasOwn(seen,3))break;}return seen;}''')
            play.click();assert observed.get('0')=='—',observed;assert observed.get('3')=='6',observed
            assert not errors,errors
            print(f'{"3D" if spatial else "2D"}: radius, diameter, vector components, live collapse and recovery verified',flush=True)
            page.close()
    finally:browser.close()
