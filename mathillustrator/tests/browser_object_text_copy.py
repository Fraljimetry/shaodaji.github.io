"""Copy full-precision geometry expressions and resolved point coordinates."""
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.evaluate('''() => {window.copied=[];Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async value=>window.copied.push(value)}})}''')
        def enter(source):
            field=page.locator('#unified-algebra-input');field.fill(source);field.press('Enter')
        def copy(row,action,value):
            before=page.evaluate('window.__round36Snapshot()')
            page.locator(row+' .object-menu-toggle').click()
            page.locator('#object-action-menu [data-action="'+action+'"]').click()
            expect(page.locator('#toast')).to_have_text('Copied to clipboard.')
            assert page.evaluate('window.copied.at(-1)')==value
            assert page.evaluate('window.__round36Snapshot()')==before
        for source in ('A=(0.123456789,2)','B=(2,4)','M=Midpoint(A,B)'):enter(source)
        copy('#objects [data-id="o1"]','copy-expression','(0.123456789, 2)')
        copy('#objects [data-id="o1"]','copy-coordinates','(0.123456789, 2)')
        copy('#objects [data-id="o3"]','copy-expression','Midpoint(A, B)')
        page.locator('#scene3d-enable').check()
        for source in ('P=(1,2,3)','Q=(3,4,5)','M=Midpoint(P,Q)'):enter(source)
        copy('#objects-3d [data-spatial-id="g3"]','copy-coordinates','(2, 3, 4)')
        copy('#objects-3d [data-spatial-id="g3"]','copy-expression','Midpoint(P, Q)')
        page.evaluate('() => {navigator.clipboard.writeText=async()=>{throw Error("denied")}}')
        page.locator('#objects-3d [data-spatial-id="g3"] .object-menu-toggle').click()
        page.locator('#object-action-menu [data-action="copy-expression"]').click()
        expect(page.locator('#toast')).to_have_text('Unable to copy to clipboard.')
        assert not errors,errors
        print('Verified 5 copy actions, unchanged document and clipboard denial feedback (mock clipboard).')
    finally:browser.close()
