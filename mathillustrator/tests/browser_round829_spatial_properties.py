"""Inspect actual layout for every spatial type and plot mode, in both locales."""
import json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
from browser_planar_inspector_matrix import configure_panel

path=Path(sys.argv[1]).resolve()
doc=json.loads(path.read_text(encoding='utf-8'))
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        html=inline_html(legacy_search_expanded=False,expose_state=True)
        hook='window.__round36Snapshot=()=>JSON.stringify(doc);'
        assert html.count(hook)==1
        page.set_content(html.replace(hook,hook+'window.__auditSpatialSelect=selectSpatialEntry;',1),wait_until='load')
        page.locator('#open-file').set_input_files(str(path))
        page.locator('#objects-3d [data-spatial-id]').first.wait_for()
        page.locator('#show-hidden').check()
        count=0
        for w,panel in [(1440,'default'),(1440,'min'),(1440,'max'),(390,None),(320,None)]:
            configure_panel(page,w,panel)
            for lang in ['en','zh']:
                page.locator('#ui-language').evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("change",{bubbles:true}))}',lang)
                for collection in ('geometry','plots'):
                    entries=doc['scene3d'][collection] if panel=='default' else list({o.get('type',o.get('kind')):o for o in doc['scene3d'][collection]}.values())
                    results=page.evaluate('''([kind,entries])=>entries.map(o=>{
                        const selected=window.__auditSpatialSelect(kind,o.id),e=document.querySelector('#properties');
                        const grid=e.querySelector('.shared-stroke-appearance,.style-controls-grid'),palette=grid.querySelector('.color-swatches'),color=grid.querySelector('input[type=color]'),a=grid.getBoundingClientRect(),b=palette.getBoundingClientRect(),c=color.getBoundingClientRect();
                        return {selected,name:e.querySelector('[data-property-label="Name"] input')?.value,expected:o.name,visible:a.width>0,fit:e.scrollWidth<=e.clientWidth+2,paletteColumns:getComputedStyle(palette).gridTemplateColumns.split(' ').length,picker:c.width,swatchFit:b.left>=a.left-1&&b.right<=a.right+1,coords:e.querySelectorAll('.spatial-coordinate-grid input').length,visibility:!!e.querySelector('[data-property-label="Visible"]')};
                    })''',['geometry' if collection=='geometry' else 'plot',entries])
                    assert len(results)==len(entries)
                    for result in results:
                        assert result['selected'] and result['name']==result['expected'],result
                        assert result['visible'] and result['fit'] and result['swatchFit'] and result['paletteColumns']==5 and result['picker']<=45 and not result['visibility'],(w,panel,lang,result)
                        assert result['coords'] in (0,3),result
                        count+=1
                print(w,panel,lang,count,flush=True)
        assert not errors,errors
        assert count==586,count
        print(f'{count} Properties layout checks completed: PASS')
    finally: browser.close()
