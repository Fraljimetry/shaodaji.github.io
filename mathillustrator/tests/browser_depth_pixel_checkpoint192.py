"""Real browser rasterization of split-depth kernel output (isolated renderer fixture)."""
import json
import subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import launch_portable_browser

root = Path(__file__).resolve().parents[1]
source = '''import {orderProjectedFaces} from './src/projected_depth_order.mjs';
const faces=[{color:'red',points:[[0,0,-1],[100,0,1],[0,100,-1]]},{color:'blue',points:[[0,0,0],[100,0,0],[0,100,0]]}];
console.log(JSON.stringify(orderProjectedFaces(faces)));'''
fragments = json.loads(subprocess.check_output(['node','--input-type=module','-e',source],cwd=root))
with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        page = browser.new_page()
        actual = page.evaluate('''async fragments => {
          const canvas=document.createElement('canvas');canvas.width=canvas.height=100;
          const ctx=canvas.getContext('2d');
          const samples=()=>[[10,10],[80,5]].map(([x,y])=>Array.from(ctx.getImageData(x,y,1,1).data));
          ctx.fillStyle='white';ctx.fillRect(0,0,100,100);
          for(const f of fragments){ctx.beginPath();f.points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.globalAlpha=.5;ctx.fillStyle=f.color;ctx.fill();}
          const raster=samples();ctx.globalAlpha=1;ctx.fillStyle='white';ctx.fillRect(0,0,100,100);
          const svg='<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100">'+fragments.map(f=>`<polygon points="${f.points.map(p=>p.slice(0,2).join(',')).join(' ')}" fill="${f.color}" opacity=".5"/>`).join('')+'</svg>';
          const img=new Image();img.src='data:image/svg+xml,'+encodeURIComponent(svg);await img.decode();ctx.drawImage(img,0,0);return [raster,samples()];
        }''',fragments)
        expected=[[127,64,191,255],[191,64,127,255]]
        for output in actual:
            for pixel, oracle in zip(output, expected):
                assert all(abs(a-b)<=2 for a,b in zip(pixel,oracle)), (actual,expected)
        print('PASS: Canvas and SVG source-over pixels match independent oracle:',actual)
    finally:
        browser.close()
