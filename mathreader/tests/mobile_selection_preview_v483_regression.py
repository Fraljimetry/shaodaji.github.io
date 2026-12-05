"""Controlled Chromium viewport and reference image geometry regression."""
from pathlib import Path
import re
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
src=(root/'js/70-command-ui-runtime.js').read_text()
handler=re.search(r'^function handleReaderVisualViewportChange\([\s\S]*?\n}',src,re.M).group()
marker=re.search(r'marker.style.top=([^;]+);',src).group(1)
count=0
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for w,h in [(320,568),(393,660),(568,320),(1024,768)]:
        page=browser.new_page(viewport={'width':w,'height':h},is_mobile=True,has_touch=True)
        page.set_content('<meta name="viewport" content="width=device-width,initial-scale=1"><div id="selection">Selected controls</div><div class="reference-preview"><div class="reference-preview-image-wrap"><img class="reference-preview-image"><span class="reference-preview-target"></span></div></div>')
        page.add_style_tag(content=(root/'mathreader.css').read_text())
        page.add_script_tag(content='function updateMobileOverlayViewport(){} function closeManualPageIndexOcrMenu(){} function closeBibliographyContextMenu(){} function hideReferencePreview(){} function hideSelectionToolbar(){document.querySelector("#selection").hidden=true}\n'+handler+'\nwindow.visualViewport.addEventListener("resize",handleReaderVisualViewportChange);window.visualViewport.addEventListener("scroll",handleReaderVisualViewportChange);')
        for event in ['resize','scroll']:
            page.evaluate('(event)=>{document.querySelector("#selection").hidden=false;visualViewport.dispatchEvent(new Event(event))}',event)
            assert page.locator('#selection').is_visible()==(w>860);count+=1
        for iw,ih in [(800,400),(400,800),(1000,100)]:
            page.evaluate('''async ([w,h])=>{const img=document.querySelector('img');img.src=`data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"></svg>`;await img.decode();document.querySelector('.reference-preview').style.setProperty('--reference-preview-image-height','80px')}''',[iw,ih])
            box=page.locator('img').bounding_box(); wrap=page.locator('.reference-preview-image-wrap').bounding_box()
            assert abs(box['width']/box['height']-iw/ih)<.08;count+=1
            assert abs(box['height']-wrap['height'])<=2.1;count+=1
        for offset,expected in [(0,'0%'),(.5,'50%'),(1,'100%'),(None,'42%')]:
            actual=page.evaluate('(offset)=>{const data={snapshot:{targetOffset:offset}};return '+marker+'}',offset)
            assert actual==expected,(actual,expected);count+=1
        page.close()
    browser.close()
print(f'{count} selection lifecycle and preview geometry assertions passed')
