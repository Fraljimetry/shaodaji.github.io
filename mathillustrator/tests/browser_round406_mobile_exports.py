"""Validate actual mobile 2D/3D download bytes and unchanged project state."""
import json, os, io
from xml.etree import ElementTree as ET
from PIL import Image
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, cmd

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('MATHILLUSTRATOR_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    for width,height,three_d in [(390,844,False),(820,1180,True),(1180,820,True)]:
        page=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,is_mobile=True,accept_downloads=True,device_scale_factor=2)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
        if three_d:
            page.locator('#right-collapse').tap();page.locator('#scene3d-enable').check();page.locator('#right-collapse').tap()
        page.locator('#left-collapse').tap()
        if three_d:
            page.locator('#command').fill('sin(x)*cos(y)');page.locator('#command-form button').tap()
        else:
            cmd(page,'A=(1,2)')
        page.locator('#left-collapse').tap()
        page.wait_for_function("!document.querySelector('#render-info').textContent.includes('rendering')")
        state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        before=state()
        for label,fmt in [('SVG','SVG'),('PNG','PNG'),('JPEG','JPEG'),('WebP','WEBP'),('JSON project','JSON')]:
            page.locator('#export-open').tap()
            with page.expect_download(timeout=30000) as pending:
                page.get_by_role('button',name=label,exact=True).tap()
            data=pending.value.path().read_bytes()
            if fmt=='SVG':
                root=ET.fromstring(data);assert root.tag.endswith('}svg')
                if three_d:assert len(root.findall('.//{http://www.w3.org/2000/svg}polygon'))>50
            elif fmt=='JSON':
                saved=json.loads(data);assert saved['settings']==before['settings'];assert saved['scene3d']==before['scene3d']
            else:
                with Image.open(io.BytesIO(data)) as im:
                    assert im.format==fmt and min(im.size)>100;im.load()
            assert state()==before, label
            print(f'PASS {width}x{height} {label} ({len(data)} bytes)',flush=True)
        assert not errors,errors
        page.close()
    browser.close()
