"""Bulk appearance must match individual semantic roles and numeric limits."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(7000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        snap=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        algebra=page.locator('#unified-algebra-input')
        def command(text):
            algebra.fill(text);algebra.press('Enter')
        for text in ('A=(0,0)','B=(2,0)','C=(0,2)','O=Circle(A,B)','P=Polygon(A,B,C)'):
            command(text)
        byname=lambda n:next(o for o in snap()['objects'] if o['name']==n)
        def row(n): return page.locator(f'#objects [data-id="{byname(n)["id"]}"]').first
        props=page.locator('#properties')
        row('A').click();row('B').click(modifiers=['Control'])
        assert props.locator('.style-width').count()==0
        point_style=props.locator('[data-property-label="Point style"] select')
        assert point_style.input_value()=='solid'
        point_style.select_option('cross')
        assert all(byname(n)['style']['pointShape']=='cross' for n in ('A','B'))
        page.locator('#undo').click()
        assert all(byname(n)['style'].get('pointShape','solid')=='solid' for n in ('A','B'))
        row('O').click();row('P').click(modifiers=['Control'])
        line_style=props.locator('[data-property-label="Line style"] select')
        assert line_style.input_value()=='solid'
        line_style.select_option('dashed')
        assert all(byname(n)['style']['linePattern']=='dashed' for n in ('O','P'))
        fill=props.locator('.style-fill input[type=color]')
        assert fill.count()==1
        fill.fill('#234567');fill.dispatch_event('change')
        for name in ('O','P'):
            assert byname(name)['style']['fill']=='#234567' and byname(name)['style']['fillEnabled'] is True
        page.locator('#undo').click()
        assert byname('O')['style']['fill']!='#234567'
        page.locator('#scene3d-enable').check()
        page.locator('#plot-mode').select_option('vector3d')
        for _ in range(2):
            for sel,val in (('#command','x'),('#command-y','y'),('#command-z','z')):page.locator(sel).fill(val)
            page.locator('#command').press('Enter')
        plots=lambda:snap()['scene3d']['plots']
        assert len(plots())==2
        p=page.locator('#objects-3d [data-plot3d]')
        p.nth(0).click();p.nth(1).click(modifiers=['Control'])
        width=props.locator('.style-width input')
        assert width.count()==1 and width.get_attribute('max')=='12'
        width.fill('13');width.press('Tab')
        assert all(o['lineWidth']==1.5 for o in plots())
        width.fill('4');width.press('Tab')
        assert all(o['lineWidth']==4 for o in plots()), (plots(),page.locator('#toast').inner_text(),width.input_value())
        page.locator('#undo').click();assert all(o['lineWidth']==1.5 for o in plots())
        page.locator('#redo').click();assert all(o['lineWidth']==4 for o in plots()), (plots(),page.locator('#toast').inner_text(),width.input_value())
        assert not errors,errors
        print('Planar point/closed fill roles and spatial vector bulk limits, atomic undo/redo verified')
    finally:browser.close()
