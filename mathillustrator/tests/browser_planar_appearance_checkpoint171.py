"""Current planar opacity contract on the complete inspector fixture inventory."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        html=inline_html(expose_state=True,legacy_search_expanded=False)
        hook='window.__round36Snapshot=()=>JSON.stringify(doc);'
        assert html.count(hook)==1
        page.set_content(html.replace(hook,hook+'window.__auditSelect=select;',1),wait_until='load')
        covered=set(); missing=set(); inspected=set(); counts={k:0 for k in ("point","line","width","stroke","fill")}
        for name in ('mathillustrator_advanced_geometry_atlas.json','planar_inspector_supplement.json','round198_plot2d.json'):
            fixture=Path(__file__).parent/'fixtures'/name
            page.locator('#open-file').set_input_files(str(fixture))
            page.locator('#scene3d-enable').uncheck()
            if name=="mathillustrator_advanced_geometry_atlas.json":
                page.locator("#zoom-out").click(click_count=4)
            objects=json.loads(page.evaluate('window.__round36Snapshot()'))['objects']
            assert len(objects)==len(json.loads(fixture.read_text())['objects'])
            for obj in objects:
                kind=obj['type']; ident=obj['id']
                if kind in covered: continue
                page.evaluate('id=>window.__auditSelect(id)',ident)
                prop=page.locator('#properties [data-property-label="Opacity"] input')
                assert prop.count()==1,(kind,ident)
                inspected.add(kind)
                selector=f'#drawing .clickable[data-id="{ident}"]'
                if not page.locator(selector).count():
                    missing.add(kind);continue
                initial=obj['style']['opacity']
                def edit(value):
                    prop.fill(str(value));prop.press('Tab')
                    page.wait_for_function('([id,v])=>JSON.parse(window.__round36Snapshot()).objects.find(o=>o.id===id).style.opacity===v',arg=[ident,value])
                def alpha(value):
                    return page.locator(selector).evaluate_all('(els)=>els.flatMap(e=>[e,...e.querySelectorAll("[opacity]")]).map(e=>e.getAttribute("opacity")).filter(x=>x!==null).map(Number)')
                edit(.4)
                assert .4 in alpha(.4),(kind,ident,alpha(.4))
                edit(0)
                assert page.locator(selector).count()==0 or all(page.locator(selector).evaluate_all('els=>els.map(e=>e.getAttribute("pointer-events")==="none")')),(kind,ident)
                edit(initial)
                assert initial in alpha(initial),(kind,ident,alpha(initial))
                def live_style():
                    return page.evaluate('id=>JSON.parse(window.__round36Snapshot()).objects.find(o=>o.id===id).style',ident)
                def attrs(attr):
                    return page.locator(selector).evaluate_all('(els)=>els.flatMap(e=>[e,...e.querySelectorAll("*")]).map(e=>e.getAttribute('+json.dumps(attr)+')).filter(x=>x!==null)')
                props=page.locator('#properties')
                point=props.get_by_label('Point style',exact=True)
                line=props.get_by_label('Line style',exact=True)
                if point.count():
                    original=point.input_value()
                    point.select_option('cross')
                    assert live_style()['pointShape']=='cross' and page.locator(selector+' path').count()>0,(kind,ident)
                    point.select_option('empty')
                    assert live_style()['pointShape']=='empty' and 'transparent' in attrs('fill'),(kind,ident)
                    point.select_option(original)
                    counts['point']+=1
                elif line.count() and kind not in ('freehand','morphism'):
                    original=line.input_value()
                    line.select_option('dotted')
                    assert live_style()['linePattern']=='dotted' and '2 5' in attrs('stroke-dasharray'),(kind,ident,attrs('stroke-dasharray'))
                    line.select_option(original)
                    counts['line']+=1
                if kind=='node' and not obj.get('nodeBorder'):
                    props.locator('.node-font-row .compact-property-check input').check()
                width=props.locator('.style-width input')
                if width.count():
                    original=live_style()['width']
                    # Arrow strokes clamp against screen-space arrow length.
                    # Compare an unsaturated low width with a high width.
                    width.fill('0.2');width.press('Tab')
                    assert live_style()['width']==.2,(kind,ident,live_style())
                    before=attrs('stroke-width')
                    width.fill('7');width.press('Tab')
                    assert live_style()['width']==7,(kind,ident,live_style())
                    after=attrs('stroke-width')
                    assert before!=after,(kind,ident,before[:5],after[:5])
                    width.fill(str(original));width.press('Tab')
                    counts['width']+=1
                stroke=props.locator('.style-stroke input[type=color]')
                if stroke.count() and stroke.is_enabled():
                    original=stroke.input_value()
                    stroke.fill('#13579b');stroke.dispatch_event('change')
                    assert live_style()['stroke']=='#13579b' and '#13579b' in attrs('stroke')+attrs('fill'),(kind,ident,attrs('stroke'),attrs('fill'))
                    stroke.fill(original);stroke.dispatch_event('change')
                    counts['stroke']+=1
                fill=props.locator('.style-fill input[type=color]')
                if fill.count() and fill.is_enabled():
                    original=fill.input_value()
                    fill.fill('#a65432');fill.dispatch_event('change')
                    assert live_style()['fill']=='#a65432' and '#a65432' in attrs('fill'),(kind,ident,attrs('fill'))
                    fill.fill(original);fill.dispatch_event('change')
                    counts['fill']+=1
                covered.add(kind);missing.discard(kind)
                print('verified',kind,flush=True)
        assert len(inspected)==45,(len(inspected),inspected)
        assert len(covered)==45,(len(covered),missing)
        assert not errors,errors
        print('PASS: inspected',len(inspected),'rendered',len(covered),'styles',counts,flush=True)
    finally:browser.close()
