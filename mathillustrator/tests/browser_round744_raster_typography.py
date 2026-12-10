"""Verify label ink survives actual raster export at mobile and desktop widths."""
import io, json, os
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900}, accept_downloads=True)
        errors=[]
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('dialog', lambda d:d.accept())
        page.set_default_timeout(10000)
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        doc=json.loads(page.evaluate('window.__round36Snapshot()'))
        doc['scene3d']['geometry']=[{'id':'a','type':'point','xyz':[0,0,0],'name':'θ'}]
        def load(show):
            doc['scene3d']['geometry'][0]['showLabel']=show
            page.locator('#open-file').set_input_files({'name':'typography.json','mimeType':'application/json','buffer':json.dumps(doc).encode()})
            page.locator('[data-geometry3d-point="a"]').wait_for(state='attached')
        def export(fmt):
            page.locator('#export-open').click()
            with page.expect_download(timeout=45000) as pending:
                page.locator('#export-options button',has_text=fmt).click()
            return Image.open(io.BytesIO(pending.value.path().read_bytes())).convert('RGB')
        for width,height in [(1440,900),(390,844),(320,640)]:
            page.set_viewport_size({'width':width,'height':height})
            load(True)
            label=page.locator('[data-geometry3d-label="a"]')
            label.wait_for(state='attached')
            bounds=label.evaluate('''e=>{const b=e.getBBox(),v=e.ownerSVGElement.viewBox.baseVal;return [b.x,b.y,b.width,b.height,v.width,v.height]}''')
            x,y,w,h,vw,vh=bounds
            assert x>=-1 and y>=-1 and x+w<=vw+1 and y+h<=vh+1,bounds
            assert label.evaluate('e=>getComputedStyle(e).fontStyle')=='italic'
            if os.getenv('MI_TYPOGRAPHY_SCREENSHOT') and width==320:
                page.screenshot(path=os.environ['MI_TYPOGRAPHY_SCREENSHOT'])
            formats=('PNG','JPEG','WebP') if width==1440 else ('PNG',)
            shown={f:export(f) for f in formats}
            load(False)
            for fmt,image in shown.items():
                hidden=export(fmt)
                assert image.size==hidden.size,(width,fmt,image.size,hidden.size)
                sx,sy=image.width/vw,image.height/vh
                region=(max(0,int((x-3)*sx)),max(0,int((y-3)*sy)),min(image.width,int((x+w+3)*sx)+1),min(image.height,int((y+h+3)*sy)+1))
                diff=ImageChops.difference(image,hidden).crop(region)
                ink=sum(max(pixel)>30 for pixel in (diff.get_flattened_data() if hasattr(diff,"get_flattened_data") else diff.getdata()))
                assert ink>=5,(width,fmt,region,ink)
                print(width,fmt,'label ink pixels:',ink,flush=True)
        assert not errors,errors
        print('PASS: desktop/mobile spatial label bounds and raster label ink')
    finally:
        browser.close()
