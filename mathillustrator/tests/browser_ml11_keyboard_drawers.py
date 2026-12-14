"""Isolated real stylesheet test of keyboard-constrained property scrolling."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import launch_portable_browser
ROOT=Path(__file__).resolve().parents[1]
CSS=(ROOT/'style.css').read_text()
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':390,'height':844},has_touch=True)
        for w,h,visible in [(320,640,240),(390,844,300),(844,390,190)]:
            page.set_viewport_size({'width':w,'height':h})
            for algebra in (False,True):
                page.set_content(f'''<html style="--mi-visible-height:{visible}px;--appbar-height:100px" class="mobile-keyboard-open"><head><style>{CSS}</style></head><body class="mobile-left-open"><div style="height:100px"></div><main class="workspace"><aside class="leftpanel {'algebra-open' if algebra else ''}"><div class="panelhead"><button id="left-collapse">Close</button></div><div class="object-tools">Find</div>{'<section id="algebra-panel"><form id="algebra-form"><input></form><div id="algebra-list">'+('<div class="object">Object</div>'*12)+'</div></section>' if algebra else '<div class="objects" id="objects">'+('<div class="object">Object</div>'*12)+'</div>'}<section class="properties-dock" id="properties-dock"><div class="properties-head">Properties</div><div class="properties" id="properties">{''.join('<div class="field"><label>Value</label><input></div>' for _ in range(12))}<div class="field"><input id="target"></div></div></section></aside></main></body></html>''')
                result=page.evaluate('''()=>{const drawer=document.querySelector('.leftpanel'),dock=document.querySelector('#properties-dock'),props=document.querySelector('#properties'),target=document.querySelector('#target');target.focus();target.scrollIntoView({block:'end'});const d=drawer.getBoundingClientRect(),t=target.getBoundingClientRect();return {dock:dock.clientHeight,props:props.clientHeight,scroll:props.scrollHeight,visible:t.bottom<=d.bottom+1&&t.top>=d.top,header:document.querySelector('.panelhead').getBoundingClientRect().top>=d.top-1,overflow:props.scrollHeight-props.clientHeight}}''')
                assert result['overflow']<=1 and result['visible'] and result['header'], (w,h,algebra,result)
                print('PASS',w,h,visible,algebra,result,flush=True)
    finally: browser.close()
