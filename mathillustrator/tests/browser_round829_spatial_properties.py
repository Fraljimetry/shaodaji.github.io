"""Inspect actual layout for every spatial type and plot mode, in both locales."""
import json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

path=Path(sys.argv[1]).resolve()
doc=json.loads(path.read_text(encoding='utf-8'))
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#open-file').set_input_files(str(path))
        page.locator('#objects-3d [data-spatial-id]').first.wait_for()
        page.locator('#show-hidden').check()
        props=page.locator('#properties')
        count=0
        for w,h in [(1440,900),(390,844),(320,640)]:
            page.set_viewport_size({'width':w,'height':h})
            if not page.locator('#show-hidden').is_visible(): page.locator('#left-collapse').click()
            for lang in ['en','zh']:
                page.locator('#ui-language').evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("change",{bubbles:true}))}',lang)
                for collection,attr in [('geometry','data-spatial-id'),('plots','data-plot3d')]:
                    for o in (doc['scene3d'][collection] if w==1440 else list({o.get('type',o.get('kind')):o for o in doc['scene3d'][collection]}.values())):
                        row=page.locator(f'[{attr}="{o["id"]}"]')
                        row.locator('.object-label').evaluate('e=>e.click()')
                        assert props.locator('[data-property-label="Name"] input').input_value()==o['name']
                        result=props.evaluate('''e=>{const grid=e.querySelector('.spatial-appearance-grid,.plot-color-grid'), palette=grid.querySelector('.color-swatches'), color=grid.querySelector('input[type=color]'), a=grid.getBoundingClientRect(), b=palette.getBoundingClientRect(), c=color.getBoundingClientRect();return {visible:a.width>0,fit:e.scrollWidth<=e.clientWidth+2,paletteColumns:getComputedStyle(palette).gridTemplateColumns.split(' ').length,picker:c.width,swatchFit:b.left>=a.left-1&&b.right<=a.right+1,coords:e.querySelectorAll('.spatial-coordinate-grid input').length,visibility:!!e.querySelector('[data-property-label="Visible"]')}}''')
                        assert result['visible'] and result['fit'] and result['swatchFit'] and result['paletteColumns']==5 and result['picker']<=45 and not result['visibility'],(w,lang,o['name'],result)
                        assert result['coords'] in (0,3),result
                        count+=1
                print(w,lang,count,flush=True)
        assert not errors,errors
        print(f'{count} Properties layout checks completed')
    finally: browser.close()
