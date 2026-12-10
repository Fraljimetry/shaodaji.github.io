"""Check actual Settings checkbox controls, not absent spatial inspector toggles."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

PROBE = '''root=>[...root.querySelectorAll('input[type=checkbox]')].filter(e=>e.getClientRects().length).map(e=>{
 const r=e.getBoundingClientRect(), l=e.closest('label');
 const walker=l&&document.createTreeWalker(l,NodeFilter.SHOW_TEXT);let boxes=[],n;
 while(walker&&(n=walker.nextNode())){if(!n.textContent.trim())continue;const range=document.createRange();range.selectNodeContents(n);boxes.push(...[...range.getClientRects()].filter(b=>b.width&&b.height));}
 return {id:e.id||e.className,w:r.width,h:r.height,label:l?.textContent.trim(),dy:boxes.length?Math.abs((r.top+r.bottom-Math.min(...boxes.map(b=>b.top))-Math.max(...boxes.map(b=>b.bottom)))/2):null};
})'''
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.set_content(inline_html(expose_state=True),wait_until='load')
        issues=[];count=0
        for width in (1440,390):
            page.set_viewport_size({'width':width,'height':830})
            for spatial in (False,True):
                if not page.locator('#settings-sections').is_visible():page.locator('#right-collapse').click()
                page.locator('#scene3d-enable').evaluate('(e,v)=>{if(e.checked!==v){e.checked=v;e.dispatchEvent(new Event("change",{bubbles:true}))}}',spatial)
                for lang in ('en','zh'):
                    page.locator('#ui-language').select_option(lang)
                    rows=page.locator('#settings-sections').evaluate(PROBE)
                    assert len(rows)>=8,(width,spatial,lang,rows)
                    assert ('scene3d-cube' in [r['id'] for r in rows])==spatial
                    assert ('labels' in [r['id'] for r in rows])!=spatial
                    for row in rows:
                        count+=1
                        if abs(row['w']-13)>1 or abs(row['h']-13)>1 or not row['label'] or row['dy'] is None or row['dy']>5:issues.append((width,spatial,lang,row))
        print(f'{count} visible Settings checkboxes; {len(issues)} inconsistencies',flush=True)
        for issue in issues:print(issue,flush=True)
        assert not issues
        print('PASS', flush=True)
    finally:browser.close()
