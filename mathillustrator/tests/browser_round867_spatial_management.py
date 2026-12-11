"""Shared spatial ordering, naming, label visibility and recoverable deletion."""
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
from browser_round45_3d_trash_storage import html, STORAGE, TRASH

def run():
    with sync_playwright() as pw:
        browser=launch_portable_browser(pw)
        try:
            page=browser.new_page(viewport={'width':1440,'height':900})
            errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            page.set_content(html({}),wait_until='load')
            snap=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
            geom=lambda:snap()['scene3d']['geometry']
            page.locator('#scene3d-enable').check()
            page.locator('#geometry3d-tool').select_option('point',force=True)
            b=page.locator('#drawing').bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
            page.mouse.click(x-80,y);page.mouse.click(x+80,y)
            assert len(geom())==2,geom()
            page.locator('#geometry3d-tool').select_option('select',force=True)
            assert geom()[0]['name']=='Point 1',geom()
            row=lambda id:page.locator(f'[data-spatial-id="{id}"]')
            row('g1').locator('.object-order-grip').press('Alt+ArrowUp')
            assert [o['id'] for o in geom()]==['g2','g1'],geom()
            page.locator('#undo').click();assert [o['id'] for o in geom()]==['g1','g2']
            assert page.locator('#labels').count()==0
            row('g1').click()
            label=page.locator('#properties [data-property-label="Label"] input')
            old_label=label.input_value()
            label.fill('');label.press('Tab')
            page.wait_for_function("!document.querySelector('#drawing [data-geometry3d-label=g1]')")
            label.fill(old_label);label.press('Tab')
            page.wait_for_function("!!document.querySelector('#drawing [data-geometry3d-label=g1]')")
            before=geom();row('g1').click();row('g1').focus();page.keyboard.press('Delete')
            assert [o['id'] for o in geom()]==['g2'],geom()
            assert page.locator('#trash-count').text_content()=='1'
            page.locator('#trash-items button').first.evaluate('e=>e.click()')
            assert sorted(geom(),key=lambda o:o['id'])==sorted(before,key=lambda o:o['id'])
            assert page.locator('#trash-count').text_content()=='0'
            # A dependent segment is removed atomically with its defining point.
            project=snap();project['scene3d']['geometry']=[*geom(),{'id':'g3','type':'segment','refs':['g1','g2'],'name':'s'}]
            project['objects']=[{'id':'o1','type':'point','name':'planar','hidden':False,'locked':False,'xy':[0,0],'style':{'stroke':'#000000','fill':'#ffffff','opacity':1,'width':1}}];project['nextId']=2
            project['meta']['title']='Management fixture'
            def load(data):
                page.locator('#open-file').set_input_files({'name':'fixture.json','mimeType':'application/json','buffer':json.dumps(data).encode()})
                page.wait_for_function("JSON.parse(window.__round36Snapshot()).meta.title==='Management fixture'")
            page.on('dialog',lambda d:d.accept());load(project)
            assert len(geom())==3
            def action(id,key):
                row(id).locator('.object-menu-toggle').click()
                page.locator(f'#object-action-menu [data-action={key}]').click()
            action('g3','lock');row('g1').locator('.object-menu-toggle').click()
            assert page.locator('#object-action-menu [data-action=delete]').is_disabled();page.keyboard.press('Escape')
            action('g3','lock');row('g1').click();row('g1').focus();page.keyboard.press('Delete')
            assert [o['id'] for o in geom()]==['g2'] and len(snap()['objects'])==1
            removed=snap();stored=json.loads(page.evaluate('(key)=>localStorage.getItem(key)',TRASH))
            assert {o['id'] for o in stored[0]['geometry3d']}=={'g1','g3'}
            page.locator('#undo').click();assert len(geom())==3 and page.locator('#trash-count').text_content()=='0'
            page.locator('#redo').click();assert len(geom())==1 and page.locator('#trash-count').text_content()=='1'
            reload=browser.new_page(viewport={'width':1440,'height':900})
            reload.set_content(html({STORAGE:json.dumps(removed),TRASH:json.dumps(stored)}),wait_until='load')
            reload.locator('#trash-items button').first.evaluate('e=>e.click()')
            assert len(json.loads(reload.evaluate('window.__round36Snapshot()'))['scene3d']['geometry'])==3
            reload.close()
            other=json.loads(json.dumps(removed));other['meta']['title']='Other project';other['scene3d']['geometry'][0]['xyz']=[8,9,10]
            page.locator('#open-file').set_input_files({'name':'other.json','mimeType':'application/json','buffer':json.dumps(other).encode()})
            page.wait_for_function("JSON.parse(window.__round36Snapshot()).meta.title==='Other project'")
            page.locator('#trash-items button').first.evaluate('e=>e.click()')
            assert len(geom())==1 and page.locator('#trash-count').text_content()=='1'
            assert not errors,errors
            print('PASS: Spatial ordering, naming, label visibility, keyboard deletion and trash restore verified')
        finally:browser.close()
if __name__=='__main__':run()
