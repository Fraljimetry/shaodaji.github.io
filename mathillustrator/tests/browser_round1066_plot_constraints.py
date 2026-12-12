"""Browser integration of live plot-backed spatial points and downstream geometry."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(8000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
        page.locator('#scene3d-enable').check()
        algebra=page.locator('#unified-algebra-input')
        def add(text):
            algebra.fill(text)
            algebra.press('Enter')
        add('k=Slider(1,3,1,1)')
        page.locator('#plot-mode').select_option('parametricCurve3d')
        for selector,value in [('#command','k*cos(t)'),('#command-y','k*sin(t)'),('#command-z','t/3-pi')]:
            page.locator(selector).fill(value)
        page.locator('#command-z').press('Enter')
        plot=state()['scene3d']['plots'][0]
        add(f'Q=PointOnPlot({plot["id"]},1)')
        add('A=(0,0,0)')
        add('M=Midpoint(Q,A)')
        def obj(name):return next(o for o in state()['scene3d']['geometry'] if o['name']==name)
        q=obj('Q');m=obj('M')
        marker=page.locator(f'[data-geometry3d-point="{q["id"]}"]')
        expect(marker).to_have_count(1)
        expect(page.locator(f'[data-geometry3d-point="{m["id"]}"]')).to_have_count(1)
        page.locator(f'[data-spatial-id="{q["id"]}"]').click()
        field=lambda label:page.locator(f'#properties [data-property-label="{label}"] input')
        assert field('Expression').input_value()==f'PointOnPlot({plot["id"]}, 1)'
        field('Expression').fill(f'PointOnPlot({plot["id"]}, 2)');field('Expression').press('Enter')
        assert obj('Q')['parameters']==[2]
        page.locator('#undo').click();assert obj('Q')['parameters']==[1]
        page.locator('#redo').click();assert obj('Q')['parameters']==[2]
        page.locator('#objects-3d [data-slider="k"] .algebra-entry-label').click()
        old=marker.get_attribute('cx');field('Value').fill('2');field('Value').press('Tab')
        expect(marker).not_to_have_attribute('cx',old)
        # Select Point on object and click an actual rendered point on the plot.
        # Existing attached point supplies an exact projected position; clicking
        # nearby on the visible curve exercises the same placement path as any plot.
        assert not errors,errors
        print('Plot-backed point algebra, property editing, downstream rendering, history and slider updates completed')
    finally:browser.close()
