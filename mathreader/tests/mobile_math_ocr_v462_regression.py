"""Chromium touch layout and crop lifecycle; no recognition model or PDF.js."""
from pathlib import Path
import re
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
def extract(path,name):
    return re.search(r'^function '+name+r'\([^\0]*?\n}', (ROOT/path).read_text(), re.M).group()
source='\n'.join(extract(path,n) for path,n in [('js/20-selection-annotations.js','positionSelectionToolbar'),('js/10-formula-ocr.js','setOcrMode'),('js/11-formula-vector.js','ocrPoint'),('js/11-formula-vector.js','updateOcrSelectionBox'),('js/11-formula-vector.js','bindOcrLayer')])
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    count=0
    for w,h in [(320,568),(390,844),(667,320),(768,1024)]:
        page=browser.new_page(viewport={'width':w,'height':h},is_mobile=True,has_touch=True)
        page.set_content('''<meta name="viewport" content="width=device-width,initial-scale=1"><div id="shell" class="mobile-right-open"><div id="layer" style="position:absolute;left:0;top:0;width:250px;height:220px"><div class="ocr-selection-box"></div></div></div><div class="selection-toolbar is-hidden" id="toolbar"><div class="selection-toolbar-grid">'''+ '<button>Action</button>'*8+'</div></div>')
        page.add_style_tag(content=(ROOT/'mathreader.css').read_text())
        page.add_script_tag(content='''const shell=document.querySelector('#shell'),layer=document.querySelector('#layer'),selectionToolbar=document.querySelector('#toolbar');let pdfDoc={},ocrMode=false,mathOcrLoading=false,mathOcrDisposing=false,mathOcrInitializationFailed=false,mathOcrDisposalFailed=false,mathOcrBackend=null,mathOcrButton=null,ocrDrag=null,formulaExtractionMode='image',currentPage=1,pinnedPage=null,canvas=null,referenceCanvas=null,crops=[];function t(en){return en}function applyOcrModeToSurfaces(){}function resetOcrBoxes(){layer.classList.remove('is-selecting')}function hideSelectionToolbar(){}function autoOpenRightSection(){shell.classList.add('mobile-right-open')}function setOcrStatus(){}function ocrNow(){return performance.now()}function cropSelectedFormula(c,l,r){return r}function recognizeMathCrop(c){crops.push(c)}'''+source+'''
        function fire(type,id,x,y,primary=true){layer.dispatchEvent(new PointerEvent(type,{pointerId:id,pointerType:'touch',isPrimary:primary,clientX:x,clientY:y,button:0,bubbles:true,cancelable:true}))} bindOcrLayer(layer);''')
        assert page.evaluate("()=>{setOcrMode(true);return !shell.classList.contains('mobile-right-open')}");count+=1
        assert page.evaluate("()=>{fire('pointerdown',1,10,10);fire('pointerdown',2,100,100,false);return ocrDrag.pointerId===1&&!shell.classList.contains('mobile-right-open')}");count+=1
        assert page.evaluate("()=>{fire('pointermove',1,30,30);fire('pointerup',1,80,60);return crops.length===1&&crops[0].width===70&&crops[0].height===50&&shell.classList.contains('mobile-right-open')}");count+=1
        assert page.evaluate("()=>{setOcrMode(true);fire('pointerdown',3,10,10);fire('pointermove',3,100,100);fire('lostpointercapture',3,100,100);return !ocrDrag&&crops.length===1&&!layer.classList.contains('is-selecting')}");count+=1
        assert page.evaluate("()=>{fire('pointerdown',4,10,10);fire('pointercancel',4,100,100);return !ocrDrag&&crops.length===1}");count+=1
        page.evaluate("()=>positionSelectionToolbar({left:10,top:0,width:50,bottom:20})")
        rect=page.locator('#toolbar').bounding_box();assert rect['y']>=0 and rect['y']+rect['height']<=h+1,(w,h,rect);count+=1
        assert page.locator('#toolbar button').first.bounding_box()['height']>=44;count+=1
        page.close()
    browser.close()
print(f'{count} mobile mathematical selection and OCR lifecycle checks passed')
