"""Touch reordering and explicit curve completion on tablet Chromium."""
import json, os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, cmd

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('MATHILLUSTRATOR_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':820,'height':1180},has_touch=True,is_mobile=True)
    page.set_default_timeout(5000)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
    state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
    cdp=page.context.new_cdp_session(page)
    def drag(a,b,cancel=False):
        a.scroll_into_view_if_needed(); b.scroll_into_view_if_needed()
        x=a.bounding_box(); y=b.bounding_box(); sx=x['x']+x['width']/2; sy=x['y']+x['height']/2; ex=y['x']+y['width']/2; ey=y['y']+y['height']-3
        for kind,points in [('touchStart',[dict(x=sx,y=sy,id=1)]),('touchMove',[dict(x=ex,y=ey,id=1)]),('touchCancel' if cancel else 'touchEnd',[])]:
            cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':points});page.wait_for_timeout(100)
    page.locator('#left-collapse').tap()
    cmd(page,'A=(1,0)');cmd(page,'B=(2,1)');cmd(page,'C=(3,2)')
    rows=page.locator('#objects .object[data-id]')
    before=rows.evaluate_all('(rs)=>rs.map(r=>r.dataset.id)')
    assert len(before)==3,before
    assert rows.first.locator('.object-order-grip').bounding_box()['width']>=44
    drag(rows.first.locator('.object-order-grip'),rows.last,True)
    assert rows.evaluate_all('(rs)=>rs.map(r=>r.dataset.id)')==before
    drag(rows.first.locator('.object-order-grip'),rows.last)
    assert rows.evaluate_all('(rs)=>rs.map(r=>r.dataset.id)')==before[1:]+before[:1]
    print('PASS touch object reorder, cancellation and 44px grip',flush=True)
    for expr in ('a=Slider(0,10,1,2)','b=Slider(0,10,1,3)'):
        page.locator('#unified-algebra-input').fill(expr);page.locator('#unified-algebra-input').press('Enter')
    sliders=page.locator('#objects .object[data-slider]')
    names=lambda:sliders.evaluate_all('(rs)=>rs.map(r=>r.dataset.slider)')
    original=names();assert len(original)==2,original
    drag(sliders.first.locator('.object-order-grip'),sliders.last)
    assert names()==original[::-1],names()
    print('PASS touch slider reorder',flush=True)
    page.locator('#left-collapse').tap();page.locator('#right-collapse').tap()
    sections=page.locator('#panel-sections > .toolgroup')
    order=lambda:sections.evaluate_all('(rs)=>rs.map(r=>r.dataset.sectionId)')
    initial=order()
    # Drop the second group on the upper half of the first group.
    drag(sections.nth(1).locator(':scope > .section-heading .section-drag-handle'),sections.first.locator(':scope > .section-heading'))
    assert order()!=initial,order()
    print('PASS touch toolbar section reorder',flush=True)
    page.locator('[data-tool-choice="polyline"]').tap();page.locator('#right-collapse').tap()
    canvas=page.locator('#drawing');box=canvas.bounding_box()
    page.touchscreen.tap(box['x']+100,box['y']+200);page.wait_for_timeout(150)
    page.locator('#finish-construction').wait_for(state='hidden')
    page.touchscreen.tap(box['x']+240,box['y']+270);page.wait_for_timeout(150)
    page.locator('#finish-construction').tap()
    assert any(o['type']=='polyline' for o in state()['objects'])
    page.locator('#finish-construction').wait_for(state='hidden')
    print('PASS touch polyline completion',flush=True)
    assert not errors,errors
    browser.close()
