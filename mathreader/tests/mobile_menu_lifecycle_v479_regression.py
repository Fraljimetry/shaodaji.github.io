"""Exercise production menu lifecycle with controlled browser state, not physical devices."""
from pathlib import Path
import re
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
def fn(file,name):
    return re.search(r'^function '+name+r'\([\s\S]*?\n}',(root/'js'/file).read_text(),re.M).group()
source='\n'.join([fn('00-core.js','positionReaderContextMenu'),fn('00-core.js','closeManualPageIndexOcrMenu'),fn('00-core.js','installManualPageIndexOcrMenu'),fn('41-equations-bibliography.js','closeBibliographyContextMenu'),fn('41-equations-bibliography.js','openBibliographyContextMenu'),fn('70-command-ui-runtime.js','handleReaderVisualViewportChange')])
count=0
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in [(320,568),(393,660),(568,320),(1024,768)]:
        page=browser.new_page(viewport={'width':w,'height':h},is_mobile=True,has_touch=True)
        page.set_content('<meta name="viewport" content="width=device-width,initial-scale=1"><div id="wrap"><div class="page-surface">page</div></div><div id="other"></div>')
        page.add_style_tag(content=(root/'mathreader.css').read_text())
        page.add_script_tag(content='''let manualPageIndexOcrMenu=null,manualPageIndexOcrStatus=null,bibliographyContextMenuState=null;
const primaryCanvasWrap=document.querySelector('#wrap'),pdfDoc={numPages:1},currentPage=1,currentFileKey='a',currentSelection=null;
const manualPageOcrBusy=false,documentOcrBusy=false,structureIndexBuilding=false,equationIndexBuildPromise=null,equationImageAssistPromise=null;
const t=(a,b)=>a,documentTextFeaturesAvailable=()=>true,bibliographyLinkKey=()=> 'k',confirmedBibliographyLinks=new Map([['k','b']]),bibliographyLinkTarget=()=>({id:'b'});
let updates=0;function updateMobileOverlayViewport(){updates++}function hideReferencePreview(){}function hideSelectionToolbar(){}'''+source+'''\ninstallManualPageIndexOcrMenu();window.visualViewport.addEventListener('resize',handleReaderVisualViewportChange);window.visualViewport.addEventListener('scroll',handleReaderVisualViewportChange);''')
        for event in ['resize','scroll']:
            page.evaluate("openBibliographyContextMenu({label:'1'},null,10,10,null)")
            page.evaluate("document.querySelector('.bibliography-context-menu').dispatchEvent(new Event('scroll'))")
            assert page.locator('.bibliography-context-menu').count()==1; count+=1
            page.evaluate("document.querySelector('#other').dispatchEvent(new Event('scroll'))")
            assert page.locator('.bibliography-context-menu').count()==0; count+=1
            page.evaluate("openBibliographyContextMenu({label:'1'},null,10,10,null);document.querySelector('.page-surface').dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,clientX:20,clientY:20}))")
            assert page.locator('.page-ocr-context-menu').count()==1; count+=1
            page.evaluate('(event)=>window.visualViewport.dispatchEvent(new Event(event))',event)
            for cls in ['bibliography-context-menu','page-ocr-context-menu']:
                assert page.locator('.'+cls).count()==(0 if w<=860 else 1),(w,event,cls); count+=1
            page.evaluate('closeBibliographyContextMenu();closeManualPageIndexOcrMenu()')
        page.evaluate("document.querySelector('.page-surface').dispatchEvent(new MouseEvent('contextmenu',{bubbles:true}));window.dispatchEvent(new Event('resize'))")
        assert page.locator('.page-ocr-context-menu').count()==0; count+=1
        page.close()
    browser.close()
print(f'{count} menu lifecycle assertions passed')
