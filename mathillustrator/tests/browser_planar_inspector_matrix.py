"""Measure populated planar inspectors in the real DOM at independent panel widths.

Selection uses the application's existing selection function via an isolated test
hook; virtual-list scrolling and real pointer selection have separate workflows.
"""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser


MEASURE = '''objects=>objects.map(o=>{
    window.__auditSelect(o.id);
    const p=document.querySelector('#properties'),r=p.getBoundingClientRect();
    return {id:o.id,type:o.type,expectedName:o.name,
      name:p.querySelector('[data-property-label="Name"] input')?.value,
      order:[...p.children].map(e=>e.dataset.propertyLabel).filter(Boolean).slice(0,3),
      width:r.width,scroll:p.scrollWidth,client:p.clientWidth,
      fields:p.querySelectorAll('input,select,textarea').length,
      overflow:[...p.querySelectorAll('input,select,textarea,button,label')]
        .filter(e=>e.getClientRects().length).map(e=>{
          const b=e.getBoundingClientRect();
          return {tag:e.tagName,type:e.type,cls:e.className,left:b.left-r.left,
            right:b.right-r.right,width:b.width};
        }).filter(e=>e.width>0&&(e.left< -1||e.right>1))};
})'''


def configure_panel(page, width, panel):
    page.set_viewport_size({'width':width,'height':900 if panel else 844})
    if not page.locator('#show-hidden').is_visible():
        page.locator('#left-collapse').click()
    if panel:
        handle=page.locator('#left-resizer')
        if panel=='default':
            handle.dblclick(force=True)
        else:
            handle.press('Home' if panel=='min' else 'End')
        actual=page.locator('.leftpanel').bounding_box()['width']
        expected={'default':310,'min':190,'max':620}[panel]
        assert abs(actual-expected)<=2,(panel,actual,expected)
    assert page.locator('#properties').is_visible()


def run():
    fixtures = Path(__file__).parent / 'fixtures'
    with sync_playwright() as pw:
        browser = launch_portable_browser(pw)
        try:
            page = browser.new_page(viewport={'width':1440,'height':900})
            errors, issues, types = [], [], set()
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('dialog', lambda d: d.accept())
            page.set_default_timeout(8000)
            html = inline_html(expose_state=True,legacy_search_expanded=False)
            hook = 'window.__round36Snapshot=()=>JSON.stringify(doc);'
            assert html.count(hook)==1
            page.set_content(html.replace(hook,hook+'window.__auditSelect=select;',1),wait_until='load')
            count = 0
            for fixture in ('mathillustrator_advanced_geometry_atlas.json','round198_plot2d.json','planar_inspector_supplement.json'):
                path = fixtures / fixture
                page.set_viewport_size({'width':1440,'height':900})
                page.locator('#open-file').set_input_files(str(path))
                page.locator('#scene3d-enable').uncheck()
                page.locator('#objects .object[data-id]').first.wait_for()
                if not page.locator('#show-hidden').is_visible():
                    page.locator('#left-collapse').click()
                page.locator('#show-hidden').check()
                objects = json.loads(page.evaluate('window.__round36Snapshot()'))['objects']
                expected_objects=json.loads(path.read_text(encoding='utf-8'))['objects']
                assert {o['id'] for o in objects}=={o['id'] for o in expected_objects},fixture
                types.update(o['type'] for o in objects)
                for width, panel in ((1440,'default'),(1440,'min'),(1440,'max'),(390,None),(320,None)):
                    configure_panel(page,width,panel)
                    representatives=objects if panel=='default' else list({(o['type'],o.get('mode','')):o for o in objects}.values())
                    for lang in ('en','zh'):
                        page.locator('#ui-language').evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("change",{bubbles:true}))}',lang)
                        results=page.evaluate(MEASURE,representatives)
                        assert len(results)==len(representatives)
                        for result in results:
                            assert result['width']>0 and result['fields']>0,(fixture,result)
                            assert result['name']==result['expectedName'],(fixture,result)
                            assert result['order']==['Name','Label format','Label'],(fixture,result)
                            if result['overflow'] or result['scroll']>result['client']+2:
                                issues.append((fixture,width,panel,lang,result))
                            count+=1
                    print(f'{fixture}: {width}/{panel}, cumulative {count}, overflow {len(issues)}',flush=True)
            for issue in issues[:20]: print(issue,flush=True)
            assert not errors, errors
            assert not issues, f'{len(issues)} overflowing configurations'
            assert count>608 and len(types)==45,(count,types)
            print(f'PASS: {count} configurations, {len(types)} planar object types',flush=True)
        finally:
            browser.close()


if __name__=='__main__': run()
