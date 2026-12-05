"""Exercise production menu positioning in Chromium, including simulated visual viewports."""
from pathlib import Path
import re
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
source=re.search(r'^function positionReaderContextMenu\([\s\S]*?\n}',(root/'js/00-core.js').read_text(),re.M).group()
count=0
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in [(320,568),(393,660),(568,320),(852,393),(1024,768)]:
        page=browser.new_page(viewport={'width':w,'height':h},is_mobile=True,has_touch=True)
        page.set_content('<meta name="viewport" content="width=device-width,initial-scale=1">')
        page.add_style_tag(content=(root/'mathreader.css').read_text())
        page.add_script_tag(content=source)
        for cls,action,margin in [('page-ocr-context-menu','',8),('bibliography-context-menu','bibliography-context-action',6)]:
            for x,y,vw,vh in [(0,0,w,h),(20,40,180,130),(30,80,220,160)]:
                b=page.evaluate('''a=>{const [cls,action,m,x,y,w,h]=a;document.body.replaceChildren();Object.defineProperty(window,'visualViewport',{configurable:true,value:{offsetLeft:x,offsetTop:y,width:w,height:h}});const menu=document.createElement('div');menu.className=cls;for(let i=0;i<8;i++){const b=document.createElement('button');b.className=action;b.textContent='Long mathematical document reference action '+i;menu.append(b)}document.body.append(menu);positionReaderContextMenu(menu,x+w-1,y+h-1,m);const r=menu.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom,menu.firstChild.getBoundingClientRect().height]}''',[cls,action,margin,x,y,vw,vh])
                if w<=860:
                    assert b[0]>=x+margin-1 and b[1]>=y+margin-1 and b[2]<=x+vw-margin+1 and b[3]<=y+vh-margin+1,(w,cls,b)
                    assert b[4]>=44,(cls,b)
                    count+=2
                else:
                    assert b[0]>=0 and b[1]>=0 and b[2]<=w and b[3]<=h,b
                    count+=1
        page.close()
    browser.close()
print(f'{count} context menu assertions passed')
