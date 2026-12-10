"""Check actual geometry of compact appearance controls, not just containment."""
import sys, json
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser, cmd

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page(viewport={'width':1440,'height':900})
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False),wait_until='load')
        cmd(page,'P=(1,2)')
        page.locator('#objects .object').first.click()
        props=page.locator('#properties')
        assert props.locator('[data-property-label="Label format"] select').count()==1
        assert props.locator('[data-property-label="Label"] input').count()==1
        page.locator('#scene3d-enable').check()
        project=Path(sys.argv[1]).resolve()
        page.locator('#open-file').set_input_files(str(project))
        page.locator('#objects-3d [data-spatial-id]').first.wait_for(state='attached',timeout=10000)
        page.locator('#show-hidden').check()
        objects=json.loads(project.read_text())['scene3d']['geometry']
        count=0
        for w,h in [(1440,900),(390,844),(320,640)]:
            page.set_viewport_size({'width':w,'height':h})
            if not page.locator("#show-hidden").is_visible(): page.locator("#left-collapse").click()
            for lang in ['en','zh']:
                page.locator('#ui-language').evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("change",{bubbles:true}))}',lang)
                for kind in ('point','line'):
                    obj=next(o for o in objects if o['type']==kind)
                    page.locator(f'[data-spatial-id="{obj["id"]}"] .object-label').evaluate('e=>e.click()')
                    m=props.locator('.shared-stroke-appearance').evaluate('''g=>{let c=g.querySelector('input[type=color]').getBoundingClientRect(),n=g.querySelector('[data-numeric-expression]').getBoundingClientRect();return {dy:Math.abs(c.y+c.height/2-n.y-n.height/2),width:n.width,tracks:getComputedStyle(g).gridTemplateRows.split(' ').length}}''')
                    assert m['dy']<=3 and 30<=m['width']<=56.5 and m['tracks']==1,(w,lang,kind,m)
                    count+=1
        print(f'{count} actual alignment checks PASS')
    finally:
        browser.close()
