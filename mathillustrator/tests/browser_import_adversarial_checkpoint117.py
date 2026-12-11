"""Failed project imports preserve document and history in actual browser."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser, cmd
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    page=browser.new_page(viewport={'width':1440,'height':900})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('dialog',lambda d:d.accept())
    page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
    cmd(page,'A=(1,2)')
    before=json.loads(page.evaluate('window.__round36Snapshot()'))
    for kind in ['duplicate','coordinate','counter','sliderCollision']:
        bad=json.loads(json.dumps(before))
        if kind=='duplicate':bad['objects'].append(bad['objects'][0])
        elif kind=='coordinate':bad['objects'][0]['xy']=[None,2]
        elif kind=='counter':bad['nextId']=1
        else:
            bad['scene3d']['geometry']=[dict(id='g1',type='point',name='P',xyz=[1,2,3])]
            bad['algebra']=dict(sliders=[dict(name='P',min=0,max=10,step=.1,value=5,visible=True,xy=[0,0])])
        page.evaluate('''payload=>document.getElementById('open-file').onchange({target:{files:[{size:100,text:async()=>JSON.stringify(payload)}],value:'bad'}})''',bad)
        assert json.loads(page.evaluate('window.__round36Snapshot()'))==before,kind
        expect(page.locator('#toast')).to_contain_text('Open failed')
    page.locator('#undo').click()
    assert json.loads(page.evaluate('window.__round36Snapshot()'))['objects']==[]
    page.locator('#redo').click()
    assert json.loads(page.evaluate('window.__round36Snapshot()'))==before
    assert not errors,errors
    print('CP117_IMPORT_PASS four failed imports preserved project and undo/redo')
    browser.close()
