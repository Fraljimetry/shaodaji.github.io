"""Touch selection with a simulated keyboard-reduced visual viewport."""
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        for width,height,visible,offset,field_id in [(390,844,360,0,'unified-algebra-input'),(320,640,300,0,'unified-algebra-input'),(844,390,240,0,'unified-algebra-input'),(390,844,360,48,'command'),(320,640,300,30,'command'),(844,390,240,20,'command')]:
            page=browser.new_page(viewport={'width':width,'height':height},has_touch=True)
            page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
            page.locator('#left-collapse').tap()
            entry=page.locator('#'+field_id)
            entry.tap();entry.fill('sqr')
            page.evaluate('''([h,o])=>{const v=visualViewport;Object.defineProperty(v,'height',{configurable:true,get:()=>h});Object.defineProperty(v,'offsetTop',{configurable:true,get:()=>o});v.dispatchEvent(new Event('resize'));v.dispatchEvent(new Event('scroll'));}''',[visible,offset])
            entry.scroll_into_view_if_needed()
            popup=page.locator('#'+field_id+'-suggestions')
            page.wait_for_function('''id=>{const f=document.getElementById(id).getBoundingClientRect(),p=document.getElementById(id+'-suggestions').getBoundingClientRect();return p.top>=f.bottom||p.bottom<=f.top}''',arg=field_id,timeout=3000)
            box=popup.bounding_box()
            assert box and box['y']>=offset and box['y']+box['height']<=visible+offset+1,(width,box)
            field=entry.bounding_box()
            assert box['y']>=field['y']+field['height'] or box['y']+box['height']<=field['y'],(width,field,box)
            assert popup.evaluate("e=>{const r=e.firstElementChild.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}"), 'hint is not hit-testable'
            assert popup.evaluate('e=>e.parentElement===document.body')
            popup.get_by_text('sqrt(…)').tap()
            expect(entry).to_have_value('sqrt()');expect(entry).to_be_focused()
            assert entry.evaluate('e=>e.selectionStart')==5
            expect(popup).to_be_hidden()
            page.close()
            print(f'PASS: {width}x{height}, visible {visible}, offset {offset}, {field_id}, touch completion and caret')
    finally: browser.close()
