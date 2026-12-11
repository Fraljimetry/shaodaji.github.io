"""Mixed geometry/plot deletion is atomic, including history and trash."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import launch_portable_browser
from browser_round45_3d_trash_storage import html, TRASH

def run():
    with sync_playwright() as pw:
        browser=launch_portable_browser(pw)
        try:
            page=browser.new_page(viewport={'width':1440,'height':900})
            page.set_default_timeout(5000)
            errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            page.set_content(html({}),wait_until='load')
            snap=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))['scene3d']
            page.locator('#scene3d-enable').check()
            page.locator('#plot-mode').select_option('implicit3d')
            page.locator('#command').fill('x^2+y^2+z^2=3')
            page.locator('#command-form button').click()
            page.locator('#command').fill('x^2+y^2+z^2=4')
            page.locator('#command-form button').click()
            a=page.locator('#unified-algebra-input');a.fill('P=(3,0,0)');a.press('Enter')
            assert len(snap()['geometry'])==1 and len(snap()['plots'])==2
            g=page.locator('[data-spatial-id]').first;p=page.locator('[data-plot3d]').first;q=page.locator('[data-plot3d]').nth(1)
            p.locator('.object-menu-toggle').click();page.locator('#object-action-menu [data-action=lock]').click()
            g.click();p.click(modifiers=['Control']);q.click(modifiers=['Control']);p.focus();page.keyboard.press('Delete')
            assert len(snap()['geometry'])==1 and len(snap()['plots'])==2
            assert page.locator('#trash-count').text_content()=='0'
            p.locator('.object-menu-toggle').click();page.locator('#object-action-menu [data-action=lock]').click()
            g.click();p.click(modifiers=['Control']);q.click(modifiers=['Control']);assert page.locator('#objects-3d .selected').count()==3
            q.click(modifiers=['Control']);assert page.locator('#objects-3d .selected').count()==2
            q.click(modifiers=['Control']);assert page.locator('#objects-3d .selected').count()==3
            assert '3 selected' in page.locator('#properties').inner_text()
            page.locator('#properties').get_by_role('button',name='Lock',exact=True).click()
            assert all(o.get('locked') for o in snap()['geometry']+snap()['plots'])
            page.locator('#properties').get_by_role('button',name='Unlock',exact=True).click()
            assert not any(o.get('locked') for o in snap()['geometry']+snap()['plots'])
            opacity=page.locator('#properties .style-opacity input').first
            opacity.fill('0.5');opacity.press('Tab')
            assert all(o['opacity']==0.5 for o in snap()['geometry']+snap()['plots'])
            page.locator('#undo').click()
            g.click();p.click(modifiers=['Control']);q.click(modifiers=['Control'])
            p.focus();page.keyboard.press('Delete')
            assert not snap()['geometry'] and not snap()['plots']
            entry=json.loads(page.evaluate('(key)=>localStorage.getItem(key)',TRASH))[0]
            assert len(entry['geometry3d'])==1 and len(entry['plots3d'])==2
            page.locator('#undo').click();assert len(snap()['geometry'])==1 and len(snap()['plots'])==2
            page.locator('#redo').click();assert not snap()['geometry'] and not snap()['plots']
            page.locator('#trash-items button').first.evaluate('e=>e.click()')
            assert len(snap()['geometry'])==1 and len(snap()['plots'])==2
            g.click();p.click(modifiers=['Control']);q.click(modifiers=['Control'])
            p.focus();page.keyboard.press('Control+c');page.keyboard.press('Control+v')
            assert len(snap()['geometry'])==2 and len(snap()['plots'])==4, snap()
            assert len({o['id'] for o in snap()['plots']})==4
            page.locator('#undo').click()
            assert len(snap()['geometry'])==1 and len(snap()['plots'])==2
            g.click();p.click(modifiers=['Control']);q.click(modifiers=['Control'])
            p.focus();page.keyboard.press('Control+d')
            assert len(snap()['geometry'])==2 and len(snap()['plots'])==4
            page.locator('#undo').click()
            assert len(snap()['geometry'])==1 and len(snap()['plots'])==2
            print('Mixed clipboard copy, paste, duplicate and atomic undo verified')
            a.fill('t=Slider(0,5,1,2)');a.press('Enter')
            slider=page.locator('#objects-3d [data-slider=t]')
            full=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
            g.click();p.click(modifiers=['Control']);slider.click(modifiers=['Control'])
            assert page.locator('#objects-3d .selected').count()==3
            assert '3 selected' in page.locator('#properties').inner_text()
            page.locator('#properties').get_by_role('button',name='Lock',exact=True).click()
            assert full()['algebra']['sliders'][0]['locked']
            slider.focus();page.keyboard.press('Delete');assert len(full()['algebra']['sliders'])==1 and len(snap()['geometry'])==1
            page.locator('#properties').get_by_role('button',name='Unlock',exact=True).click()
            slider.focus();page.keyboard.press('Delete')
            assert not full()['algebra']['sliders'] and not snap()['geometry'] and len(snap()['plots'])==1
            page.locator('#undo').click();assert len(full()['algebra']['sliders'])==1 and len(snap()['geometry'])==1 and len(snap()['plots'])==2
            page.locator('#redo').click();assert not full()['algebra']['sliders'] and not snap()['geometry']
            page.locator('#trash-items button').first.evaluate('e=>e.click()')
            assert len(full()['algebra']['sliders'])==1 and len(snap()['geometry'])==1 and len(snap()['plots'])==2
            a.fill('Q=(t,0,0)');a.press('Enter')
            g.click();slider.click(modifiers=['Control']);slider.focus();page.keyboard.press('Delete')
            assert len(full()['algebra']['sliders'])==1 and len(snap()['geometry'])==2
            print('Mixed slider lock, atomic deletion, undo, restoration and dependency rejection verified')
            assert not errors,errors
            print('PASS: Mixed geometry/plot deletion, undo, redo and trash restoration verified')
        finally:browser.close()
if __name__=='__main__':run()
