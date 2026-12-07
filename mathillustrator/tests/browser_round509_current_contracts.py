"""Current replacements for obsolete first-failure contracts; not historical-suite parity."""
import argparse
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_chromium, cmd, download, object_action


def saved(page):
    return json.loads(download(page, 'Save').read_text())


def run(engine):
    with sync_playwright() as pw:
        browser = launch_chromium(pw) if engine == 'chromium' else pw.firefox.launch()
        try:
            page = browser.new_page(viewport={'width':1440,'height':900}, accept_downloads=True)
            page.set_default_timeout(8000)
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('dialog', lambda d: d.accept())
            page.set_content(inline_html(legacy_search_expanded=False), wait_until='load')
            expect(page.locator('[data-tool-choice="point"]')).to_be_visible()
            # Independently assert both supported background/default-style pairs.
            for background, foreground in [('#ffffff','#000000'),('#000000','#ffffff')]:
                if page.locator('#background').evaluate('e=>e.value') != background:
                    page.locator('#background').click()
                assert page.locator('#background').evaluate('e=>e.value') == background
                assert page.locator('#default-stroke').input_value() == foreground
                assert page.locator('#default-fill').input_value() == foreground
            red = page.locator('[data-color-swatches="default"][data-color-property="stroke"] button[data-color="#ef4444"]')
            red.click()
            assert page.locator('#default-stroke').input_value() == '#ef4444'
            expect(red).to_have_attribute('aria-pressed','true')
            assert page.locator('#settings-sections > .controls').evaluate_all('ns=>ns.map(n=>n.dataset.sectionId)') == ['plotting','geometry-options','settings-3d','new-object-style','page-appearance','interface']
            assert page.locator('#construction-tools > .geometry-subgroup').evaluate_all('ns=>ns.map(n=>n.dataset.geometryGroup)') == ['basic-points','lines-constructions','circles-conics','polygons-centers','intersections','transformations','curves']
            assert page.locator('#polygon-sides,#auto-diagram-labels,#morphism-routing').count() == 0
            for c in ['A=(0,0)','B=(3,0)','RegularPolygon(A,B,5)']:
                cmd(page,c)
            first = saved(page)
            polygon = next(o for o in first['objects'] if o['type']=='regularPolygon')
            def sides(d):
                return [o for o in d['objects'] if o.get('edgeOf')==polygon['id']]
            assert len(first['objects']) == 8 and polygon['sides']==5 and len(sides(first))==5
            assert all(o['type']=='segment' for o in sides(first))
            assert polygon['style']['stroke']=='#ef4444'
            page.locator(f'#objects .object[data-id="{polygon["id"]}"]').click()
            field=page.get_by_label('Number of sides',exact=True)
            field.fill('7');field.press('Tab')
            larger=saved(page)
            assert len(sides(larger))==7 and [o['id'] for o in sides(larger)[:5]]==[o['id'] for o in sides(first)]
            page.locator('#undo').click();assert saved(page)['objects']==first['objects']
            page.locator('#redo').click();assert saved(page)['objects']==larger['objects']
            row=page.locator('#objects .object[data-id="o1"]')
            page.locator('#show-hidden').uncheck()
            # The list deliberately closes open menus on scroll; finish scrolling first.
            row.scroll_into_view_if_needed()
            page.evaluate('()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))')
            object_action(page,row,'visibility')
            expect(row).to_have_count(0)
            assert saved(page)['objects'][0]['hidden'] is True
            page.locator('#show-hidden').check();expect(row).to_have_count(1)
            page.locator('#object-input-toggle').click();page.locator('#object-search').fill('NoSuchObject987')
            expect(page.locator('#objects .object')).to_have_count(0)
            page.locator('#object-search').fill('');expect(row).to_have_count(1)
            page.locator('#export-open').click()
            assert page.get_by_role('button',name='TikZ / PGF',exact=True).count()==0
            assert '<svg' in download(page,'SVG').read_text()
            # New isolated desktop project: close at the first vertex.
            p=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
            p.set_default_timeout(8000);p.on('pageerror',lambda e:errors.append(str(e)))
            p.set_content(inline_html(legacy_search_expanded=False),wait_until='load')
            p.locator('[data-tool-choice="polygon"]').click()
            box=p.locator('#drawing').bounding_box()
            for x,y in [(0.35,0.35),(0.65,0.35),(0.50,0.65)]:
                p.mouse.click(box['x']+box['width']*x,box['y']+box['height']*y)
            expect(p.locator('#finish-construction')).not_to_have_attribute('hidden','')
            p.mouse.click(box['x']+box['width']*.35,box['y']+box['height']*.35)
            d=saved(p);poly=next(o for o in d['objects'] if o['type']=='polygon')
            assert len(poly['refs'])==3 and len(d['objects'])==7
            assert len([o for o in d['objects'] if o.get('edgeOf')==poly['id']])==3
            assert not errors,errors
        finally:
            browser.close()
    print(f'ROUND509_CURRENT_CONTRACTS_PASS: {engine}')


if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--engine',choices=['chromium','firefox'],default='chromium')
    run(parser.parse_args().engine)
