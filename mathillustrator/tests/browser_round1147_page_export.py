"""Page frame and raster resolution parity in both dimensions."""
import io
from xml.etree import ElementTree as ET
from PIL import Image
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser = launch_chromium(pw)
    page = browser.new_page(viewport={'width':1440,'height':900}, accept_downloads=True)
    page.set_default_timeout(12000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_content(inline_html(expose_state=True), wait_until='load')
    def download(label):
        page.locator('#export-open').click()
        with page.expect_download() as pending:
            page.locator('#export-options button').filter(has_text=label).click()
        return pending.value.path().read_bytes()
    for spatial in (False, True):
        page.locator('#scene3d-enable').set_checked(spatial)
        page.locator('#page').select_option('square')
        page.locator('#export-region').select_option('page')
        page.wait_for_selector('#drawing [data-page-frame]',state='attached')
        page.locator('#export-width').fill('0')
        page.locator('#export-width').dispatch_event('change')
        assert page.locator('#export-scale').is_enabled()
        page.locator('#export-scale').select_option('2')
        root=ET.fromstring(download('SVG'))
        w,h=map(float,(root.attrib['width'],root.attrib['height']))
        assert abs(w-h)<1e-8
        assert not any('data-page-frame' in n.attrib for n in root.iter())
        image=Image.open(io.BytesIO(download('PNG')))
        assert image.size==(round(w*2),round(h*2)),image.size
        page.locator('#export-width').fill('640')
        page.locator('#export-width').dispatch_event('change')
        assert page.locator('#export-scale').is_disabled()
        assert Image.open(io.BytesIO(download('PNG'))).size==(640,640)
        page.locator('#page').select_option('infinite')
        assert page.locator('#export-region').input_value()=='viewport'
        assert page.locator('#export-region option[value="page"]').evaluate('e=>e.disabled')
        print(f'{"3D" if spatial else "2D"}: square SVG, 2x PNG, 640px PNG, page reset verified',flush=True)
    assert not errors,errors
    browser.close()
