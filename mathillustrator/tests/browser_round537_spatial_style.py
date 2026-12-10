"""Canvas line selection, spatial style and vector preview."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium
with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        b=page.locator('#drawing').bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
        page.locator('#geometry3d-tool').select_option('arrow', force=True)
        page.mouse.click(x,y);page.mouse.move(x+130,y+40)
        page.locator('[data-geometry3d-preview-arrow]').wait_for(state='attached')
        page.mouse.click(x+130,y+40)
        line=page.locator('[data-geometry3d-linear="g3"]');line.wait_for(state='attached')
        page.locator('[data-spatial-id="g1"]').click()
        size=page.locator('#properties [data-property-label="Size"] input');size.fill('8');size.press('Tab')
        page.wait_for_function("document.querySelector('[data-geometry3d-point=g1]')?.getAttribute('r')==='8'")
        page.locator('#geometry3d-tool').select_option('select', force=True)
        coords=line.evaluate("e=>{const p=new DOMPoint((+e.getAttribute('x1')+ +e.getAttribute('x2'))/2,(+e.getAttribute('y1')+ +e.getAttribute('y2'))/2).matrixTransform(e.getScreenCTM());return [p.x,p.y]}")
        page.mouse.click(*coords)
        page.locator('[data-spatial-id="g3"].selected').wait_for()
        width=page.locator('#properties [data-property-label="Width"] input');width.fill('5');width.press('Tab')
        color=page.locator('#properties [data-property-label="Stroke"] input');color.fill('#123456');color.dispatch_event('change')
        page.wait_for_function("document.querySelector('[data-geometry3d-linear=g3]')?.getAttribute('stroke')==='#123456'")
        state=json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']['geometry']
        assert state[2]['lineWidth']==5 and state[2]['color']=='#123456',state
        assert not errors,errors
        print('Round537 Chromium: vector preview, canvas selection, size, width and color verified')
    finally: browser.close()
