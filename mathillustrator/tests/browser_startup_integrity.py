"""Load the real release over HTTP, including all native ES module requests."""
from pathlib import Path
from threading import Thread
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
from browser_smoke import launch_chromium
import re
ROOT=Path(__file__).resolve().parents[1]
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

def run():
    version=re.search(r'src="\./src/app\.mjs\?(cut=round\d+)"', (ROOT/'index.html').read_text())[1]
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(ROOT.parent)))
    thread=Thread(target=server.serve_forever,daemon=True);thread.start()
    try:
        with sync_playwright() as pw:
            browser=launch_chromium(pw)
            try:
                page=browser.new_page(); errors=[]; failed=[]; modules=[]
                page.on('pageerror',lambda e:errors.append(str(e)))
                page.on('requestfailed',lambda r:failed.append(r.url))
                def response(r):
                    if r.status>=400: failed.append(f'{r.status}: {r.url}')
                    if '.mjs?' in r.url: modules.append(r.url)
                page.on('response',response)
                page.goto(f'http://127.0.0.1:{server.server_port}/{ROOT.name}/index.html',wait_until='load',timeout=20000)
                for spatial in (False,True):
                    if spatial: page.locator('#scene3d-enable').check()
                    page.locator('#basic-tools button[data-tool-choice]').first.wait_for(state='attached',timeout=10000)
                    assert not errors and not failed,(errors,failed)
                page.wait_for_timeout(4500)
                assert not page.locator('#mathillustrator-startup-error').count()
                assert len(set(modules))>=30 and all(u.endswith('?'+version) for u in modules),modules
                assert len(modules)==len(set(modules)),modules
                assert not errors and not failed,(errors,failed)
                print(f'PASS: HTTP startup verified: {len(modules)} unique versioned modules; 2D and 3D initialized')
            finally: browser.close()
    finally: server.shutdown();server.server_close();thread.join(timeout=2)
if __name__=='__main__':run()
