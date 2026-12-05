"""Observe temporary export canvas release and compare repeated image output."""
import hashlib,json,os,time,statistics
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html,cmd,download

def main():
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
        try:
            page=browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
            page.set_content(inline_html(legacy_search_expanded=False),wait_until='load')
            cmd(page,'sin(x)')
            page.evaluate('''()=>{window.exportCanvases=[];const original=HTMLCanvasElement.prototype.toBlob;HTMLCanvasElement.prototype.toBlob=function(...args){window.exportCanvases.push(this);return original.apply(this,args)}}''')
            for scale in ('1','4'):
                page.locator('#export-scale').select_option(scale)
                for fmt in ('PNG','JPEG','WebP'):
                    times=[]; hashes=[]
                    for _ in range(3):
                        page.locator('#export-open').click()
                        start=time.perf_counter(); path=download(page,fmt);times.append((time.perf_counter()-start)*1000)
                        hashes.append(hashlib.sha256(path.read_bytes()).hexdigest());path.unlink();path.parent.rmdir()
                    assert len(set(hashes))==1,(scale,fmt,hashes)
                    print(json.dumps(dict(scale=scale,format=fmt,median_ms=round(statistics.median(times),2),sha256=hashes[0],retained_pixels=page.evaluate('exportCanvases.reduce((n,c)=>n+c.width*c.height,0)'))),flush=True)
            if not os.getenv('ROUND459_BASELINE'):
                assert page.evaluate('exportCanvases.length===18 && exportCanvases.every(c=>c.width===0 && c.height===0)')
        finally:browser.close()
if __name__=='__main__':main()
