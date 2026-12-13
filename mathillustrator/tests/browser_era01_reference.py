"""Contextual reference access: isolated Chromium, bilingual and responsive."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser, ROOT

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    page = browser.new_page(viewport={'width':1440,'height':900})
    page.set_default_timeout(5000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(inline_html(legacy_search_expanded=False),wait_until='load')
    page.evaluate("()=>{window.open=(url,target,features)=>{window.reference=[url,target,features]}}")
    for spatial in (False,True):
        if spatial:
            page.set_viewport_size({'width':1440,'height':900})
            page.evaluate("document.body.classList.remove('mobile-left-open','mobile-right-open')")
            page.locator('#scene3d-enable').check(timeout=5000)
        for lang in ('en','zh','en'):
            page.locator('#ui-language').select_option(lang)
            for width in (1440,768,390,320):
                page.set_viewport_size({'width':width,'height':900})
                page.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")
                if width<=700 and not page.evaluate("document.body.classList.contains('mobile-left-open')"): page.locator('#left-collapse').click()
                page.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")
                for selector, label in (('#algebra-reference','代数命令参考' if lang=='zh' else 'Algebra command reference'),('#plot-reference','绘图表达式参考' if lang=='zh' else 'Plot expression reference')):
                    control=page.locator(selector)
                    assert control.get_attribute('aria-label')==label
                    assert control.get_attribute('title')==label
                    assert control.is_visible(),(spatial,lang,width,selector)
                    r=control.bounding_box(); assert r['x']>=0 and r['x']+r['width']<=width+1,(width,selector,r)
                    assert r['width']>= (44 if width<=700 else 28)-0.1,(width,selector,r)
                page.locator('#unified-algebra-input').fill('A=(1,2)')
                page.locator('#algebra-reference').click()
                assert page.evaluate('window.reference')==['expression-reference.html?v=dr07#'+('spatial-geometry' if spatial else 'algebra'),'_blank','noopener']
                assert page.locator('#unified-algebra-input').input_value()=='A=(1,2)'
                page.locator('#plot-mode').select_option('domain3d' if spatial else 'domainColoring')
                page.locator('#plot-reference').click()
                assert page.evaluate('window.reference[0]').endswith('#complex-functions')
                page.locator('#plot-mode').select_option('surface3d' if spatial else 'function')
                page.locator('#plot-reference').click()
                assert page.evaluate('window.reference[0]').endswith('#syntax')
                page.locator('#object-input-toggle').click()
                assert not page.locator('#algebra-reference').is_visible()
                page.locator('#object-input-toggle').click()
                assert page.locator('#algebra-reference').is_visible()
                print('OK',spatial,lang,width,flush=True)
    assert not errors,errors
    browser.close()
    tutorial=(ROOT/'expression-reference.html').read_text(encoding='utf8')
    for anchor in ('spatial-geometry','algebra','complex-functions','syntax'):
        assert f'id="{anchor}"' in tutorial
