"""Chromium controlled visual viewport and keyboard selection geometry."""
from pathlib import Path
import re
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
src=(root/'js/70-command-ui-runtime.js').read_text()
functions='\n'.join(re.search(r'^function '+name+r'\([\s\S]*?\n}',src,re.M).group() for name in ['updateMobileOverlayViewport','commandPaletteButtons','setCommandPaletteSelection'])
count=0
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in [(320,568),(393,660),(568,320)]:
        page=browser.new_page(viewport={'width':w,'height':h},is_mobile=True,has_touch=True)
        page.set_content('<meta name="viewport" content="width=device-width,initial-scale=1"><div class="command-palette"><div class="command-palette-card"><input><div class="command-list">'+''.join(f'<button class="command-item">Item {i}</button>' for i in range(40))+'</div></div></div>')
        page.add_style_tag(content=(root/'mathreader.css').read_text())
        page.add_script_tag(content='let commandPaletteSelectionIndex=-1; const commandList=document.querySelector(".command-list");\n'+functions)
        for scale,left,top,width,height in [(1,0,0,w,180),(2,30,40,w/2,h/2)]:
            page.evaluate('''(v)=>{for(const [k,x] of Object.entries(v))Object.defineProperty(visualViewport,k,{configurable:true,value:x});updateMobileOverlayViewport()}''',dict(scale=scale,offsetLeft=left,offsetTop=top,width=width,height=height))
            box=page.locator('.command-palette').bounding_box()
            for key,value in [('x',left),('y',top),('width',width),('height',height)]:
                assert abs(box[key]-value)<1,(box,key,value);count+=1
            for idx in [39,0,20,21]:
                page.evaluate('(i)=>setCommandPaletteSelection(i)',idx)
                item=page.locator('.is-current').bounding_box(); panel=page.locator('.command-list').bounding_box()
                assert item['y']>=panel['y']-1 and item['y']+item['height']<=panel['y']+panel['height']+1,(item,panel);count+=1
                assert page.locator('.is-current').inner_text()==f'Item {idx}';count+=1
            if scale==2:
                assert page.evaluate('document.documentElement.style.getPropertyValue("--mobile-keyboard-inset")')=='0px';count+=1
        page.close()
    browser.close()
print(f'{count} command palette assertions passed')
