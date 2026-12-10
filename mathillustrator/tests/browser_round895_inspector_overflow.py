"""Inspect spatial property controls for horizontal clipping across languages and widths."""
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
                    rows=props.evaluate('''p=>{const r=p.getBoundingClientRect();return [...p.querySelectorAll('input,select,button,label')].filter(e=>e.getClientRects().length).map(e=>{const b=e.getBoundingClientRect();return {tag:e.tagName,type:e.type,text:e.textContent?.trim().slice(0,65),cls:e.className,left:b.left-r.left,right:b.right-r.right,width:b.width}}).filter(e=>e.width>0&&(e.left< -1||e.right>1))}''')
                    if rows: issues.append((width,lang,obj['type'],rows))
                    count+=1
        print(f'{count} inspector configurations; {len(issues)} with overflow')
        for issue in issues[:30]: print(issue)
        assert not issues, f'{len(issues)} configurations with horizontal overflow'
        print('PASS', flush=True)
    finally:
        browser.close()
