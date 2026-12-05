"""Visible viewport geometry and mobile scroll ownership in Chromium."""
from pathlib import Path
import re
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
source=re.search(r'^function positionSelectionToolbar\([^\0]*?\n}',(ROOT/'js/20-selection-annotations.js').read_text(),re.M).group()
count=0
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in [(320,568),(393,660),(568,320),(852,393),(1024,768)]:
        page=browser.new_page(viewport={'width':w,'height':h},is_mobile=True,has_touch=True)
        page.set_content('<meta name="viewport" content="width=device-width,initial-scale=1"><div class="selection-toolbar is-hidden" id="toolbar"><div class="selection-toolbar-grid">'+'<button>Action</button>'*8+'</div></div><div class="sidebar">'+''.join(f'<div class="{c}">'+ '<p>Entry</p>'*50+'</div>' for c in ['structure-index','equation-index','bibliography-index','document-map-list'])+'</div><button class="welcome-recent-item">Recent</button>')
        page.add_style_tag(content=(ROOT/'mathreader.css').read_text())
        page.add_script_tag(content="const selectionToolbar=document.querySelector('#toolbar');"+source)
        for x,y,vw,vh in [(0,0,w,h),(20,40,w-40,180),(60,80,180,130)]:
            page.evaluate('v=>{Object.defineProperty(window,"visualViewport",{configurable:true,value:{offsetLeft:v[0],offsetTop:v[1],width:v[2],height:v[3]}});positionSelectionToolbar({left:v[0]+10,top:v[1]+10,width:40,bottom:v[1]+30})}',[x,y,vw,vh])
            b=page.locator('#toolbar').bounding_box()
            if w<=860:
                assert b['x']>=x+7 and b['y']>=y+7 and b['x']+b['width']<=x+vw-7 and b['y']+b['height']<=y+vh-7,(w,b,x,y,vw,vh)
            else:
                assert b['x']>=0 and b['y']>=0 and b['x']+b['width']<=w and b['y']+b['height']<=h
            count+=1
        for c in ['structure-index','equation-index','bibliography-index','document-map-list']:
            actual=page.locator('.'+c).evaluate('e=>getComputedStyle(e).maxHeight')
            assert (actual=='none')==(w<=860),(w,c,actual);count+=1
        if w<=860:
            assert page.locator('.welcome-recent-item').bounding_box()['height']>=44;count+=1
        page.close()
    browser.close()
print(f'{count} visible viewport and scroll ownership assertions passed')
