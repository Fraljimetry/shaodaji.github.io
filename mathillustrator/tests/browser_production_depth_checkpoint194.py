"""Execute actual production SVG/Canvas paint functions with analytic depth fixtures."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page()
        html = inline_html(expose_state=True, legacy_search_expanded=False)
        hook = '''window.__paintDepthFixture=async (faces, strokes, perspective, mesh)=>{
          const ordered=orderProjectedFaces(faces,{strokes,perspective});
          if(!ordered)throw Error('Depth fixture exceeded budget');
          const svg=el('svg',{xmlns:'http://www.w3.org/2000/svg',width:100,height:100});
          const canvas=document.createElement('canvas');canvas.width=canvas.height=100;
          const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,100,100);
          const state={alpha:1};
          for(const value of ordered){const p={kind:value.paintOutline?'line':'face',value};append3DPrimitive(svg,p,mesh);paint3DCanvasPrimitive(ctx,p,state,mesh);}
          const read=()=>[[10,10],[80,5]].map(([x,y])=>Array.from(ctx.getImageData(x,y,1,1).data));
          const raster=read();ctx.globalAlpha=1;ctx.fillStyle='white';ctx.fillRect(0,0,100,100);
          const img=new Image();img.src='data:image/svg+xml,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));await img.decode();ctx.drawImage(img,0,0);
          return [raster,read()];
        };'''
        # The production app does not import the kernel directly; expose the exact
        # module identity already loaded by plot3d via the test import map.
        import re
        spec = re.search(r'"(mi/projected_depth_order\.mjs\?[^" ]+)":', html).group(1)
        html = html.replace('window.__round36Snapshot=', f'import {{orderProjectedFaces}} from "{spec}";\n'+hook+'\nwindow.__round36Snapshot=', 1)
        page.set_content(html, wait_until='load')
        for perspective in (False, True):
            depth = (lambda q: 3.5-1/q) if perspective else (lambda q:q)
            for opacity in (.5,1):
                faces=[dict(color='#ff0000',shade=1,rangeColor=True,opacity=opacity,points=[[0,0,depth(.2)],[100,0,depth(.6)],[0,100,depth(.2)]]),dict(color='#0000ff',shade=1,rangeColor=True,opacity=opacity,points=[[0,0,depth(.4)],[100,0,depth(.4)],[0,100,depth(.4)]])]
                actual=page.evaluate('args=>window.__paintDepthFixture(...args)',[faces,[],perspective,False])
                expected=[[127,64,191,255],[191,64,127,255]] if opacity==.5 else [[0,0,255,255],[255,0,0,255]]
                for output in actual:
                    for pixel, oracle in zip(output,expected):
                        assert all(abs(a-b)<=2 for a,b in zip(pixel,oracle)), (perspective,opacity,actual,expected)
        print('PASS: production Canvas and SVG, orthographic/perspective, translucent/opaque, 16 independent pixel samples')
    finally:
        browser.close()
