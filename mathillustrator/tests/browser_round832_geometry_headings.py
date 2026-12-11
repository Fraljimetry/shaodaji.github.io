"""Compare computed 2D and 3D geometry heading typography."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_content(inline_html(legacy_search_expanded=False),wait_until='load')
        count=0
        for width,height in [(1440,900),(390,844),(320,640)]:
            page.set_viewport_size({'width':width,'height':height})
            for lang in ('en','zh'):
                page.locator('#ui-language').evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("change",{bubbles:true}))}',lang)
                data=page.evaluate('''()=>{const font=e=>[parseFloat(getComputedStyle(e).fontSize),getComputedStyle(e).fontWeight];const a=document.querySelector('#construction-tools .geometry-subgroup .section-toggle');const b=[...document.querySelectorAll('#geometry3d-palette .geometry-subgroup > h4 .section-toggle')];const t=document.querySelector('#spatial-geometry-tools > h3 .section-toggle');return {a:font(a),b:b.map(font),t:font(t)}}''')
                assert data['b'] and all(x==data['a'] and x[0]<data['t'][0] for x in data['b']),data
                count+=len(data['b'])
        print(f'{count} comparative heading checks PASS')
    finally:
        browser.close()
