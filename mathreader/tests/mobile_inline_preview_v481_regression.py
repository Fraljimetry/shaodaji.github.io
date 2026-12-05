"""Chromium geometry with production CSS/functions and controlled viewport state."""
from pathlib import Path
import re
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
def fn(file,name):
    return re.search(r'^function '+name+r'\([\s\S]*?\n}',(root/'js'/file).read_text(),re.M).group()
count=0
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in [(320,568),(393,660),(568,320),(1024,768)]:
        page=browser.new_page(viewport={'width':w,'height':h},is_mobile=True,has_touch=True)
        page.set_content('''<meta name="viewport" content="width=device-width,initial-scale=1"><div class="sidebar" style="width:260px;height:240px;transform:translateX(0)"><div class="outline-edit-row"><button class="outline-item">Heading</button><button class="outline-overflow-button">...</button><div class="outline-edit-actions"><button class="outline-edit-button">Reselect</button><button class="outline-edit-button">Remove</button></div></div><div id="next">Next</div></div><a id="link" style="position:absolute;left:190px;top:200px">Reference</a><div class="reference-preview"><div class="reference-preview-header">Reference</div><img class="reference-preview-image" style="height:200px"></div>''')
        page.add_style_tag(content=(root/'mathreader.css').read_text())
        page.add_script_tag(content=fn('40-outline-structure.js','positionOutlineEditActions')+'\n'+fn('70-command-ui-runtime.js','positionMobileReferencePreview'))
        menu=page.locator('.outline-edit-actions'); nextrow=page.locator('#next'); before=nextrow.bounding_box()['y']
        page.evaluate("document.querySelector('.outline-edit-row').classList.add('has-edit-menu');positionOutlineEditActions(document.querySelector('.outline-overflow-button'),document.querySelector('.outline-edit-actions'))")
        if w<=860:
            assert menu.evaluate('e=>getComputedStyle(e).position')=='static'; count+=1
            assert nextrow.bounding_box()['y']>before; count+=1
            for b in menu.locator('button').all():
                assert b.bounding_box()['height']>=44 and b.bounding_box()['width']>=44; count+=1
            page.evaluate("document.querySelector('.outline-edit-row').classList.remove('has-edit-menu')")
            assert not menu.is_visible(); count+=1
            assert abs(nextrow.bounding_box()['y']-before)<1; count+=1
            for x,y,vw,vh in [(0,0,w,h),(40,50,180,140),(80,100,130,95)]:
                page.evaluate('''([x,y,w,h])=>{for(const [key,value] of Object.entries({offsetLeft:x,offsetTop:y,width:w,height:h}))Object.defineProperty(window.visualViewport,key,{configurable:true,value});positionMobileReferencePreview(document.querySelector('#link'),document.querySelector('.reference-preview'))}''',[x,y,vw,vh])
                r=page.locator('.reference-preview').bounding_box()
                assert r['x']>=x+7 and r['y']>=y+7,(w,r);count+=1
                assert r['x']+r['width']<=x+vw-7 and r['y']+r['height']<=y+vh-7,(w,r);count+=1
        else:
            assert menu.evaluate('e=>getComputedStyle(e).position')=='fixed';count+=1
            assert abs(nextrow.bounding_box()['y']-before)<1;count+=1
        page.close()
    browser.close()
print(f'{count} inline edit and reference preview assertions passed')
