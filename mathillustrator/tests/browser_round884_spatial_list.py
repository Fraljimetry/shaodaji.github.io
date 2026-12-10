"""Spatial list navigation, visible-value search and empty-state parity."""
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        page.locator('#scene3d-enable').check()
        root=page.locator('#objects-3d')
        expect(root.locator('.empty-objects')).to_have_text('No objects')
        entry=page.locator('#unified-algebra-input')
        for expression in ['t=Slider(-2,2,1,1)','u=Slider(0,10,1,7)']:
            entry.fill(expression);entry.press('Enter')
        expect(page.locator('#object-count')).to_have_text('2')
        expect(page.locator('#render-info')).to_have_text(__import__('re').compile(r'^2 3D objects · \d+ ms'))
        a=root.locator('[data-slider="u"]');b=root.locator('[data-slider="t"]')
        expect(a).to_have_attribute('aria-posinset','1');expect(b).to_have_attribute('aria-setsize','2')
        a.focus();a.press('ArrowDown');expect(b).to_be_focused();expect(b).to_have_class('object algebra-object-row selected')
        b.press('Home');expect(a).to_be_focused();a.press('Enter');expect(a).to_be_focused()
        page.locator('#object-input-toggle').click();search=page.locator('#object-search');search.fill('7')
        expect(a).to_be_visible();expect(b).to_have_count(0)
        search.fill('滑块');expect(root.locator('[data-slider]')).to_have_count(2)
        search.fill('Slider');expect(root.locator('[data-slider]')).to_have_count(2)
        expect(page.locator('#object-count')).to_have_text('2')
        search.fill('not-a-match');expect(root.locator('.empty-objects')).to_have_text('No matches')
        # Large scenes must preserve the complete logical inventory without
        # constructing a DOM row for every object. Navigate across both edges.
        import json
        from browser_round45_3d_trash_storage import html, STORAGE
        scene=json.loads(page.evaluate('window.__round36Snapshot()'))
        scene['scene3d']['geometry']=[{'id':f'g{i+1}','type':'point','name':f'Q{i+1}','xyz':[i%15,i//15,0]} for i in range(180)]
        large=browser.new_page(viewport={'width':1440,'height':900})
        large.on('pageerror',lambda e:errors.append(str(e)))
        large.set_content(html({STORAGE:json.dumps(scene)}),wait_until='load')
        large.locator('#scene3d-enable').check()
        lr=large.locator('#objects-3d')
        expect(large.locator('#object-count')).to_have_text('182')
        assert lr.locator('.object').count()<60
        first=lr.locator('.object').first
        first.focus();first.press('End')
        last=lr.locator('[data-spatial-id=g1]')
        expect(last).to_be_focused();expect(last).to_have_attribute('aria-posinset','182')
        expect(last).to_have_attribute('aria-setsize','182')
        last.press('Home');expect(lr.locator('[data-slider=u]')).to_be_focused()
        large.locator('#object-input-toggle').click()
        large.locator('#object-search').fill('Q180')
        expect(lr.locator('[data-spatial-id=g180]')).to_be_visible()
        expect(lr.locator('.object')).to_have_count(1)
        expect(large.locator('#object-count')).to_have_text('182')
        print('Large spatial list virtualization, global keyboard navigation and filtered search verified')
        assert not errors,errors
        print('Spatial list keyboard navigation, focus restoration, slider order/value search and empty states verified')
        print('PASS', flush=True)
    finally:browser.close()
