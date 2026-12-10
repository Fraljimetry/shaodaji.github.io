"""Check the actual common appearance layout in both plot inspectors."""
import json
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

with sync_playwright() as pw:
    browser=launch_chromium(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(8000)
        page.on('dialog',lambda d:d.accept())
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#plot-mode').select_option('vectorField')
        page.locator('#command').fill('x')
        page.locator('#command-y').fill('y')
        page.locator('#command').press('Enter')
        props=page.locator('#properties')
        def check():
            group=props.locator('.shared-stroke-appearance')
            assert group.count()==1
            m=group.evaluate('''g=>{const c=g.querySelector('input[type=color]').getBoundingClientRect(),n=g.querySelector('.style-opacity input').getBoundingClientRect(),s=g.querySelector('.color-swatches').getBoundingClientRect(),r=g.querySelector('.shared-appearance-numbers').getBoundingClientRect();return {dy:Math.abs(c.y+c.height/2-n.y-n.height/2),overlap:s.right>r.left+1,width:n.width}}''')
            assert m['dy']<=3 and not m['overlap'] and 30<=m['width']<=56.5,m
        check()
        group=props.locator('.shared-stroke-appearance')
        group.locator('.style-color-range input').check()
        assert group.locator('input[type=color]').is_disabled()
        group.locator('.style-color-range input').uncheck()
        assert group.locator('input[type=color]').is_enabled()
        project=Path(sys.argv[1]).resolve()
        page.locator('#open-file').set_input_files(str(project))
        page.locator('#objects-3d [data-plot3d]').first.wait_for(state='attached')
        if not page.locator('#show-hidden').is_checked(): page.locator('#show-hidden').check()
        count=0
        for w,h in [(1440,900),(390,844),(320,640)]:
            page.set_viewport_size({'width':w,'height':h})
            if not page.locator("#show-hidden").is_visible(): page.locator("#left-collapse").click()
            for lang in ['en','zh']:
                page.locator('#ui-language').evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("change",{bubbles:true}))}',lang)
                for plot in json.loads(project.read_text())['scene3d']['plots']:
                    page.locator(f'[data-plot3d="{plot["id"]}"] .object-label').evaluate('e=>e.click()')
                    check();count+=1
        print(f'2D vector palette toggle and {count} spatial plot alignment checks verified: PASS')
    finally:
        browser.close()
