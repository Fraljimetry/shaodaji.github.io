"""Inspect paired spatial stroke/fill palette geometry across languages and widths."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
from pathlib import Path
import json

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        page.on('dialog',lambda d:d.accept())
        page.set_default_timeout(5000)
        page.set_content(inline_html(expose_state=True), wait_until='load')
        page.locator('#scene3d-enable').check()
        fixture = Path(__file__).parent/'fixtures'/'spatial_properties_audit.json'
        page.locator('#open-file').set_input_files(str(fixture))
        page.wait_for_function('JSON.parse(window.__round36Snapshot()).scene3d.geometry?.length === 72')
        page.locator('#show-hidden').check()
        objects=json.loads(fixture.read_text())['scene3d']['geometry']
        props=page.locator('#properties')
        issues=[]
        count=0
        for width in (1440, 390):
            page.set_viewport_size({'width':width,'height':830})
            if not props.is_visible(): page.locator('#left-collapse').click()
            page.wait_for_timeout(200)
            for lang in ('en','zh'):
                page.locator('#ui-language').select_option(lang)
                for obj in objects:
                    page.locator(f'[data-spatial-id="{obj["id"]}"] .object-label').evaluate('e=>e.click()')
                    rows=props.evaluate('''p=>[...p.querySelectorAll('.style-controls-grid')].filter(g=>g.querySelector('.style-stroke .color-swatches')&&g.querySelector('.style-fill .color-swatches')).map(g=>{const a=g.querySelector('.style-stroke .color-swatches'),b=g.querySelector('.style-fill .color-swatches');const r=a.getBoundingClientRect(),s=b.getBoundingClientRect();const tiles=e=>[...e.querySelectorAll('button')].map(t=>{const q=t.getBoundingClientRect();return [q.width,q.height]});return {a:tiles(a),b:tiles(b),dy:Math.abs(r.top-s.top),overlap:r.right>s.left+1}})''')
                    for row in rows:
                        count+=1
                        if len(row['a'])!=10 or len(row['b'])!=10 or row['dy']>2 or row['overlap'] or any(abs(w-h)>1 or abs(w-v)>1 or abs(h-z)>1 for (w,h),(v,z) in zip(row['a'],row['b'])): issues.append((width,lang,obj['type'],row))
        print(f'{count} paired palette configurations; {len(issues)} inconsistencies')
        for issue in issues[:10]: print(issue)
        assert count>0 and not issues, f'{len(issues)} palette inconsistencies'
        print('PASS', flush=True)
    finally:
        browser.close()
