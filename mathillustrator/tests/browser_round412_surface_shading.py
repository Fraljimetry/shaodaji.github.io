"""Solid surface contrast, mesh, opacity, and SVG export in real Chromium."""
import json, os
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html


def run():
    with sync_playwright() as pw:
        exe=os.environ.get('MATHILLUSTRATOR_CHROMIUM') or ('/usr/bin/chromium' if os.path.isfile('/usr/bin/chromium') else None)
        browser = pw.chromium.launch(headless=True,args=['--no-sandbox'],**({'executable_path':exe} if exe else {}))
        try:
            page = browser.new_page(viewport={'width':1440,'height':900}, accept_downloads=True)
            errors=[]
            page.on('pageerror',lambda e: errors.append(str(e)))
            page.on('dialog',lambda d:d.accept())
            page.set_default_timeout(10000)
            page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
            page.locator('#scene3d-enable').check()
            page.locator('#plot-mode').select_option('surface3d')
            page.locator('#command').fill('sin(x)*cos(y)')
            page.locator('#command-form button').click()
            polygons=page.locator('#drawing polygon')
            def settled():
                page.wait_for_function("document.querySelectorAll('#drawing polygon').length>100 && !document.querySelector('#render-info').textContent.includes('rendering')")
            settled()
            page.locator('#objects-3d .object').first.click()
            state=lambda: json.loads(page.evaluate('window.__round36Snapshot()'))
            def attrs():
                return polygons.evaluate_all("ps=>ps.map(p=>[p.getAttribute('fill'),p.getAttribute('fill-opacity'),p.getAttribute('stroke'),p.getAttribute('stroke-width'),p.getAttribute('stroke-opacity'),p.getAttribute('points')])")
            def luma(s):
                r,g,b=map(int,s[4:-1].split(','));return .2126*r+.7152*g+.0722*b
            assert not page.locator('#scene3d-mesh').is_checked()
            assert all(f[2]=='none' for f in attrs())
            assert state()['scene3d']['options']['lighting'] is True
            page.locator('#scene3d-mesh').check();settled()
            colors=page.locator('[data-color-swatches="plot3d"] button[data-color]').evaluate_all("bs=>bs.map(b=>b.dataset.color)")
            colors=list(dict.fromkeys(colors+['#000000','#ffffff','#a8b8c8','#e4c7ef','#123abc']))
            for color in colors:
                picker=page.locator('#properties input[type=color]')
                picker.fill(color);picker.dispatch_event('change');settled()
                assert state()['scene3d']['plots'][0]['color']==color
                faces=attrs(); assert len(faces)>100
                assert max(luma(f[0]) for f in faces)-min(luma(f[0]) for f in faces)>25,color
                assert len({f[2] for f in faces})==1,color
                for fill,alpha,stroke,width,stroke_alpha,_ in faces:
                    assert stroke in ('#000000','#ffffff') and float(width)==.45
                    assert abs(float(stroke_alpha)-float(alpha)*.24)<1e-9
                print('PASS solid color',color,flush=True)
            before=state()
            faces=attrs()
            page.locator('#export-open').click()
            with page.expect_download() as d:page.locator('#export-options button',has_text='SVG').click()
            exported=ET.fromstring(d.value.path().read_bytes()).findall('.//{http://www.w3.org/2000/svg}polygon')
            # Export has a different viewport; shared material, count and alpha remain identical.
            keys=('fill','fill-opacity','stroke','stroke-width','stroke-opacity')
            assert sorted(tuple(e.get(k) for k in keys) for e in exported)==sorted(tuple(f[:5]) for f in faces)
            assert state()==before
            assert page.locator('#scene3d-lighting').count()==0
            page.locator('#scene3d-mesh').uncheck();settled()
            assert all(f[2]=='none' for f in attrs())
            assert [f[0] for f in attrs()]==[f[0] for f in faces]
            page.locator('#export-open').click()
            with page.expect_download() as d:page.locator('#export-options button',has_text='SVG').click()
            off=ET.fromstring(d.value.path().read_bytes()).findall('.//{http://www.w3.org/2000/svg}polygon')
            assert len(off)==len(faces) and all(e.get('stroke')=='none' for e in off)
            assert sorted(e.get('fill') for e in off)==sorted(f[0] for f in faces)
            page.locator('#export-open').click()
            with page.expect_download() as d:page.locator('#export-options button',has_text='JSON project').click()
            saved=json.loads(d.value.path().read_bytes())
            assert saved['scene3d']['options']['mesh'] is False
            assert saved['scene3d']['options']['lighting'] is True
            def reopen(project):
                page.locator('#open-file').set_input_files({'name':'mesh-test.json','mimeType':'application/json','buffer':json.dumps(project).encode()})
                page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
                settled()
            # Reopen an actual exported project after changing its current state.
            page.locator('#scene3d-mesh').check();settled()
            reopen(saved)
            page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.options.mesh===false")
            settled()
            assert not page.locator('#scene3d-mesh').is_checked()
            assert all(f[2]=='none' for f in attrs())
            assert [f[0] for f in attrs()]==[f[0] for f in faces]
            # Pre-R417 JSON: lighting is restored and mesh defaults to on.
            legacy=json.loads(json.dumps(saved));legacy['scene3d']['options'].pop('mesh');legacy['scene3d']['options']['lighting']=False
            reopen(legacy)
            page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.options.mesh===true")
            settled()
            assert state()['scene3d']['options']['lighting'] is True
            assert page.locator('#scene3d-mesh').is_checked()
            assert attrs()==faces
            print('PASS actual JSON mesh persistence and legacy lighting migration',flush=True)
            page.locator('#scene3d-opacity').fill('0.5');page.locator('#scene3d-opacity').dispatch_event('change');settled()
            assert all(abs(float(f[1])-.5)<1e-9 and abs(float(f[4])-.12)<1e-9 for f in attrs())
            page.locator('#properties .plot-color-options').get_by_text('Color range').click();settled()
            assert all(f[2]=='none' and f[4] is None for f in attrs())
            for mode,expressions in (
                ('implicit3d',('x^2+y^2+z^2=4',)),
                ('parametric3d',('cos(u)*sin(v)','sin(u)*sin(v)','cos(v)')),
                ('domain3d',('z^2+1',)),
            ):
                print('Checking surface type',mode,flush=True)
                page.locator('#new').click()
                if not page.locator('#scene3d-enable').is_checked():page.locator('#scene3d-enable').check()
                page.locator('#scene3d-detail').fill('12');page.locator('#scene3d-detail').dispatch_event('change')
                page.locator('#plot-mode').select_option(mode)
                for selector,expression in zip(('#command','#command-y','#command-z'),expressions):page.locator(selector).fill(expression)
                page.locator('#command-form button').click();settled()
                page.locator('#objects-3d .object').first.click()
                assert state()['scene3d']['plots'][0]['kind']==mode
                if mode=='domain3d':
                    assert all(f[2]=='none' for f in attrs()),'phase coloring must be unchanged'
                    page.locator('#properties select').filter(has=page.locator('option[value="solid"]')).select_option('solid');settled()
                assert not page.locator('#scene3d-mesh').is_checked()
                assert all(f[2]=='none' for f in attrs())
                page.locator('#scene3d-mesh').check();settled()
                for color in ('#000000','#22c55e','#94a3b8'):
                    picker=page.locator('#properties input[type=color]');picker.fill(color);picker.dispatch_event('change');settled()
                    assert state()['scene3d']['plots'][0]['color']==color
                    assert len({f[2] for f in attrs()})==1,(mode,color)
                    assert all(f[2] in ('#000000','#ffffff') and float(f[3])==.45 for f in attrs()),(mode,color)
                with_mesh=attrs()
                page.locator('#scene3d-mesh').uncheck();settled()
                assert all(f[2]=='none' for f in attrs()),mode
                assert [(f[0],f[5]) for f in attrs()]==[(f[0],f[5]) for f in with_mesh],mode
                page.locator('#scene3d-mesh').check();settled()
                assert attrs()==with_mesh,mode
                print('PASS solid surface type and mesh toggle',mode,flush=True)
            assert not errors,errors
            print(f'PASS R412: {len(colors)} colors, four surface types, SVG material parity, lighting, opacity, gradient/domain exclusion; no page errors',flush=True)
        finally:browser.close()


if __name__=='__main__':run()
