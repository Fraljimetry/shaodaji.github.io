"""Measure visible toolbar text, hierarchy and grid containment in both dimensions."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        count = 0
        for width in (1440, 768, 390, 320):
            page = browser.new_page(viewport={'width': width, 'height': 900})
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.set_content(inline_html(legacy_search_expanded=False), wait_until='load')
            if width < 700:
                page.locator('#right-collapse').click()
            for panel in (('default', 'narrow', 'wide') if width == 1440 else ('default',)):
                if panel != 'default':
                    page.locator('#right-resizer').press('Home' if panel == 'narrow' else 'End')
                for lang in ('en', 'zh'):
                    page.locator('#ui-language').select_option(lang, force=True)
                    signatures = []
                    for spatial in (False, True):
                        toggle = page.locator('#scene3d-enable')
                        if toggle.is_checked() != spatial:
                            toggle.click()
                        root = page.locator('#geometry3d-palette' if spatial else '#construction-tools')
                        root.wait_for(state='visible')
                        result = root.evaluate('''root=>{
                          const rect=e=>e.getBoundingClientRect();
                          const font=e=>{const s=getComputedStyle(e);return [parseFloat(s.fontSize),s.fontWeight,s.fontFamily]};
                          const visible=e=>e.getClientRects().length>0;
                          const within=(a,b)=>a.left>=b.left-1&&a.right<=b.right+1&&a.top>=b.top-1&&a.bottom<=b.bottom+1;
                          const parent=root.closest('.toolgroup');
                          const top=parent.querySelector(':scope > h3 .section-toggle');
                          const groups=[...root.querySelectorAll(':scope > .geometry-subgroup')];
                          const issues=[];let tools=0;
                          const subs=groups.map(g=>{
                            const heading=g.querySelector(':scope > h4 .section-toggle');
                            if(!heading||!visible(heading)){issues.push('missing visible heading');return null;}
                            const f=font(heading);if(f[0]>=font(top)[0])issues.push('heading hierarchy');
                            for(const button of g.querySelectorAll('.tool')){
                              if(!visible(button))continue;
                              tools++;
                              const b=rect(button),grid=rect(button.closest('.toolgrid'));
                              if(!within(b,grid))issues.push(['button outside grid',button.textContent]);
                              const label=button.querySelector('span');
                              if(!label||!label.textContent.trim()){issues.push('missing label');continue;}
                              const range=document.createRange();range.selectNodeContents(label);
                              for(const r of range.getClientRects())if(!within(r,b))issues.push(['label outside button',label.textContent,r.width,b.width]);
                              const glyph=button.querySelector('svg');
                              if(glyph&&rect(glyph).bottom>rect(label).top+1)issues.push(['glyph/label overlap',label.textContent]);
                            }
                            return f;
                          });
                          const labels=[...root.querySelectorAll('.tool span')].filter(visible).map(font);
                          return {issues,tools,subs,top:font(top),labels};
                        }''')
                        assert result['tools'] > 20 and result['subs'], (width,panel,lang,spatial,result)
                        assert not result['issues'], (width,panel,lang,spatial,result['issues'])
                        assert all(f == result['subs'][0] for f in result['subs']), result['subs']
                        assert all(f == result['labels'][0] for f in result['labels']), result['labels']
                        signatures.append((result['top'],result['subs'][0],result['labels'][0]))
                        count += result['tools']
                    assert signatures[0] == signatures[1], (width,panel,lang,signatures)
            assert not errors, errors
            page.close()
        print(f'PASS: {count} visible geometry tool typography/containment checks', flush=True)
    finally:
        browser.close()
