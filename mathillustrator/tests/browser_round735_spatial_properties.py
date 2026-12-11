"""Point Properties retain their mathematical role through undefined states."""
import os
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        html=inline_html(legacy_search_expanded=False,expose_state=True)
        hook='window.__round36Snapshot=()=>JSON.stringify(doc);'
        assert hook in html
        html=html.replace(hook,hook+'window.__resolvedPoint=()=>resolveCommittedSpatial(doc.scene3d.geometry).get(\"g1\")?.xyz??null;',1)
        page.set_content(html,wait_until='load')
        page.locator('#scene3d-enable').check()
        entry=page.locator('#unified-algebra-input')
        for definition in ['t=Slider(-1,1,1,1)','P=(t,1/t,1)']:
            entry.fill(definition);entry.press('Enter')
        def field(label):return page.locator(f'#properties [data-property-label="{label}"] input')
        def coordinate(axis):return page.locator(f'#properties .point-coordinate-grid input[aria-label^="{axis} coordinate"]')
        def choose_point():page.locator('[data-spatial-id="g1"]').click()
        def set_value(value):
            page.locator('#objects-3d [data-slider="t"] .algebra-entry-label').click()
            field('Value').fill(str(value));field('Value').press('Tab')
            choose_point()
        choose_point()
        expect(coordinate('Y')).to_have_value('1/t')
        assert page.evaluate('window.__resolvedPoint()')==[1,1,1]
        for value in (0,-1):
            set_value(value)
            for axis in 'XYZ':
                expect(coordinate(axis)).to_be_editable()
                expect(coordinate(axis)).to_have_value({'X':'t','Y':'1/t','Z':'1'}[axis])
            assert page.evaluate('window.__resolvedPoint()')==(None if value==0 else [-1,-1,1])
            expect(field('Size')).to_be_visible()
            expect(field('Width')).to_have_count(0)
            expect(field('Expression')).to_have_value('(t, 1/t, 1)')
            if value==0 and os.getenv('MI_TYPOGRAPHY_SCREENSHOT'):page.screenshot(path=os.environ['MI_TYPOGRAPHY_SCREENSHOT'])
        expect(coordinate('Y')).to_have_value('1/t')
        assert not errors,errors
        print('PASS: undefined point preserves XYZ, point size and expression; numeric recovery verified')
    finally:browser.close()
