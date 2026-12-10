"""Shared inspector column alignment and compact coordinate layout."""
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
        measured=0
        for obj in objects:
            page.locator(f'[data-spatial-id="{obj["id"]}"] .object-label').evaluate('e=>e.click()')
            rows=props.locator('.measurement-field').evaluate_all('''es=>es.map(e=>{const r=e.getBoundingClientRect(),v=e.querySelector('input').getBoundingClientRect();return [r.width,v.width,r.right-v.right]})''')
            for width,value,offset in rows:
                assert width>0 and abs(value-width*.53)<2 and abs(offset)<2,(obj['type'],width,value,offset)
                measured+=1
        assert measured>0
        point=next(o for o in objects if o['type']=='point')
        page.locator(f'[data-spatial-id="{point["id"]}"] .object-label').evaluate('e=>e.click()')
        page.set_viewport_size({'width':390,'height':830})
        if not props.is_visible(): page.locator('#left-collapse').click()
        page.wait_for_timeout(150)
        for lang in ('en','zh'):
            page.locator('#ui-language').select_option(lang)
            coords=props.locator('.point-coordinate-grid input').evaluate_all('es=>es.map(e=>({w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height,p:e.parentElement.getBoundingClientRect().width}))')
            assert len(coords)==3 and all(c['w']>0 and abs(c['w']-c['p'])<2 and c['h']>=44 for c in coords),coords
        print(f'{measured} measurement rows aligned; narrow spatial coordinate inputs verified in both languages')
        print('PASS', flush=True)
    finally:
        browser.close()
