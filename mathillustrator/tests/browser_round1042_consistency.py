"""Equivalent draft cancellation and explicit finish, with native Chromium touch input."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900},has_touch=True)
        errors=[]
        page.set_default_timeout(5000)
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True,legacy_search_expanded=True),wait_until='load')
        canvas=page.locator('#drawing')
        canvas.evaluate("e=>e.setAttribute('tabindex','0')")
        state=lambda: json.loads(page.evaluate('window.__round36Snapshot()'))
        def tool(name):
            page.locator(f'[data-tool-choice="{name}"]').evaluate("e=>e.click()")
            canvas.focus()
        def click(x,y): canvas.click(position={'x':x,'y':y})
        tool('segment'); click(160,160)
        before=state()
        canvas.press('Escape')
        assert state()==before
        assert canvas.get_attribute('data-tool')=='segment'
        canvas.press('Escape')
        assert canvas.get_attribute('data-tool')=='select'
        for name,kind in [('polygon','polygon'),('closedSpline','spline')]:
            tool(name)
            count=len(state()["objects"])
            for x,y in [(170,170),(270,190),(220,290)]: click(x,y)
            canvas.press('Enter')
            assert any(o['type']==kind for o in state()['objects'][count:]),state()['objects']
        tool('point')
        box=canvas.bounding_box(); x=box['x']+box['width']/2; y=box['y']+box['height']/2
        session=page.context.new_cdp_session(page)
        def touch(kind,points):
            session.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[dict(id=i,x=a,y=b) for i,a,b in points]})
            page.wait_for_timeout(80)
        click(box['width']/2+48,box['height']/2+25)
        point_id=state()['objects'][-1]['id']
        tool('point')
        circle=canvas.locator(f'circle[data-id="{point_id}"]').first
        initial=float(circle.get_attribute('cx'))
        before=state()
        touch('touchStart',[(1,x-35,y)])
        touch('touchStart',[(1,x-35,y),(2,x+35,y)])
        touch('touchMove',[(1,x-70,y),(2,x+70,y)])
        assert abs(float(circle.get_attribute('cx'))-initial)>5
        page.keyboard.press('Escape');page.wait_for_timeout(100)
        assert abs(float(circle.get_attribute('cx'))-initial)<1
        touch('touchMove',[(1,x-90,y),(2,x+90,y)])
        touch('touchEnd',[])
        assert abs(float(circle.get_attribute('cx'))-initial)<1
        assert state()==before
        assert not errors,errors
        print('Planar draft Escape, Enter completion, pinch rollback and no ghost geometry verified')
    finally: browser.close()
