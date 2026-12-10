"""A committed geometry edit must not leave an obsolete construction draft."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium
with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(6000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        def objects(): return json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d'].get('geometry',[])
        def tool(name): page.locator('#geometry3d-tool').select_option(name, force=True)
        b=page.locator('#drawing').bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
        tool('point');page.mouse.click(x,y)
        page.locator('[data-spatial-id="g1"]').click()
        tool('segment');page.mouse.click(x,y)
        draft=page.locator('[data-geometry3d-draft]');draft.wait_for(state='attached')
        field=page.locator('#properties [data-property-label="X"] input');field.fill('1');field.press('Tab')
        assert objects()[0]['xyz'][0]==1,objects()
        draft.wait_for(state='detached',timeout=2500)
        page.mouse.click(x-100,y+60)
        assert len(objects())==1,objects()
        draft.wait_for(state='attached')
        page.mouse.click(x+100,y-50)
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).scene3d.geometry.at(-1)?.type==='segment'")
        assert len(objects())==4,objects()
        assert not errors,errors
        print('Spatial draft invalidation and fresh construction after committed geometry edit: verified')
    finally: browser.close()
