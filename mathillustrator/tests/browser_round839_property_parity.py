"""Compare point field order and exact expression focus behavior in both dimensions."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_content(inline_html(expose_state=True),wait_until='load')
        entry=page.locator('#unified-algebra-input')
        for spatial in (False,True):
            if spatial: page.locator('#scene3d-enable').check()
            tail=',3' if spatial else ''
            entry.fill('A=(1.123456789123,2'+tail+')');entry.press('Enter')
            page.locator('[data-spatial-id="g1"]' if spatial else '#objects .object').first.click()
            props=page.locator('#properties')
            order=props.evaluate('''r=>Array.from(r.children).map(e=>e.dataset.propertyLabel|| (e.classList.contains('point-coordinate-grid')?'coordinates':null)).filter(Boolean)''')
            assert order.index('Label')<order.index('coordinates'),order
            expr=props.locator('.construction-expression-editor')
            assert '1.123457,' in expr.input_value(),expr.input_value()
            expr.focus();assert '1.123456789123,' in expr.input_value(),expr.input_value()
            expr.press('Tab');assert '1.123457,' in expr.input_value(),expr.input_value()
        print('Both dimensions: label order and expression precision verified: PASS')
    finally: browser.close()
