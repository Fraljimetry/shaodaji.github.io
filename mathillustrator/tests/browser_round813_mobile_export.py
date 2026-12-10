"""Portable touch-viewport export: actual bytes, codec policy and document invariance."""
import io
import json
from xml.etree import ElementTree as ET
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser, snapshot

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width':390,'height':844}, has_touch=True,
                                device_scale_factor=2, accept_downloads=True)
        page.set_default_timeout(10000)
        page.on("dialog", lambda d: d.accept())
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_content(inline_html(expose_state=True, legacy_search_expanded=False), wait_until='load')
        page.locator('#right-collapse').tap()
        page.locator('#scene3d-enable').check()
        page.locator('#right-collapse').tap()
        doc = snapshot(page)
        doc['scene3d']['geometry'] = [{'id':'a','type':'point','xyz':[0,0,0],'name':'θ'}]
        def load(show, transparent):
            doc['scene3d']['geometry'][0]['showLabel'] = show
            doc['settings']['exportTransparent'] = transparent
            page.locator('#open-file').set_input_files({'name':'export.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
            expect(page.locator('[data-geometry3d-point="a"]')).to_have_count(1)
            expect(page.locator('[data-geometry3d-label="a"]')).to_have_count(int(show))
        def download(label):
            before = snapshot(page)
            page.locator('#export-open').tap()
            button = page.get_by_role('button',name=label,exact=True)
            expect(button).to_be_enabled()
            with page.expect_download(timeout=45000) as pending:
                button.tap()
            data = pending.value.path().read_bytes()
            expect(page.locator('#export-menu')).to_be_hidden()
            assert snapshot(page) == before, label
            return data
        codecs = {'PNG':'image/png','JPEG':'image/jpeg','WebP':'image/webp'}
        supported = page.evaluate('''m=>Object.fromEntries(Object.entries(m).map(([k,v])=>[k,document.createElement('canvas').toDataURL(v).startsWith('data:'+v+';')]))''', codecs)
        assert supported['PNG'], supported
        for width,height in [(390,844),(844,390),(320,640)]:
            page.set_viewport_size({'width':width,'height':height})
            for transparent in (False,True):
                load(True,transparent)
                svg = ET.fromstring(download('SVG'))
                label = next(e for e in svg.iter() if e.get('data-geometry3d-label')=='a')
                assert ''.join(label.itertext())=='θ' and label.get('font-style')=='italic', ET.tostring(label)
                shown = {}
                for fmt in codecs:
                    if not supported[fmt] or (transparent and fmt=='JPEG'):
                        page.locator('#export-open').tap()
                        expect(page.get_by_role('button',name=fmt,exact=True)).to_be_disabled()
                        page.keyboard.press('Escape')
                        expect(page.locator('#export-menu')).to_be_hidden()
                        print('FORMAT UNAVAILABLE OR INAPPLICABLE',width,transparent,fmt,flush=True)
                        continue
                    with Image.open(io.BytesIO(download(fmt))) as im:
                        assert im.format==fmt.upper(),(fmt,im.format)
                        shown[fmt]=im.convert('RGBA')
                    assert shown[fmt].getpixel((2,2))[3]==(0 if transparent else 255)
                assert json.loads(download('JSON project'))==snapshot(page)
                load(False,transparent)
                for fmt, image in shown.items():
                    with Image.open(io.BytesIO(download(fmt))) as im:
                        hidden=im.convert('RGBA')
                    assert image.size==hidden.size
                    assert ImageChops.difference(image.convert('RGB'),hidden.convert('RGB')).getbbox(),fmt
                print('PASS',width,height,'transparent' if transparent else 'opaque',list(shown),flush=True)
        assert not errors,errors
        print('PASS: R813 portable mobile viewport export bytes, codec policy and document invariance')
    finally:
        browser.close()
