#!/usr/bin/env python3
"""Exercise real HTML, stylesheet and bootstrap in Chromium; use local HTTP.
No PDF.js, OCR or external network needed. External dependencies are blocked.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import argparse
import shutil
import re
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]

def isolated(browser):
    html = (ROOT / 'index.html').read_text(encoding='utf8')
    html = re.sub(r'<script async src="https://[^"]+"></script>', '', html)
    html = re.sub(r'<script type="module" id="reader-bootstrap"[^>]*></script>', '', html)
    html = re.sub(r'<link rel="stylesheet" id="reader-stylesheet"[^>]*>', '', html)
    css = (ROOT / 'mathreader.css').read_text(encoding='utf8')
    for width in (1280, 375):
        for fault in ('none', 'missing-css', 'stale-css', 'missing-bootstrap', 'missing-part', 'css-error-event'):
            page = browser.new_page(viewport={'width': width, 'height': 800})
            try:
                page.set_content(html)
                assert not page.locator('#theme-button').is_visible(), 'raw UI leaked before startup'
                if fault == 'none':
                    page.add_style_tag(content=css)
                    page.evaluate("window.dispatchEvent(new CustomEvent('mathreader:ready'))")
                    assert page.locator('#theme-button').is_visible()
                    assert not page.locator('#reader-startup').is_visible()
                else:
                    if fault == 'stale-css':
                        page.add_style_tag(content=':root { --mathreader-css-release: 498; }')
                    if fault in ('missing-css', 'stale-css'):
                        page.evaluate("window.dispatchEvent(new CustomEvent('mathreader:ready'))")
                    elif fault == 'missing-part':
                        page.evaluate("window.dispatchEvent(new CustomEvent('mathreader:startup-error', {detail:'js/00-core.js (404)'}))")
                        assert 'js/00-core.js' in page.locator('#reader-startup-message').inner_text()
                    else:
                        target = 'reader-bootstrap' if fault == 'missing-bootstrap' else 'reader-stylesheet'
                        page.evaluate("id => { const el=document.createElement('span'); el.id=id; document.body.append(el); el.dispatchEvent(new Event('error')); }", target)
                    assert page.locator('#reader-startup-retry').is_visible()
                    assert not page.locator('#theme-button').is_visible()
                print(f'isolated DOM {width}px {fault}: PASS')
            finally:
                page.close()


def run():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--chromium-exe', default=shutil.which('chromium'))
    parser.add_argument('--isolated', action='store_true', help='Only test the actual startup guard with injected events; no HTTP')
    args = parser.parse_args()
    if args.isolated:
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path=args.chromium_exe, args=['--no-sandbox'])
            try:
                isolated(browser)
            finally:
                browser.close()
        return
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT.parent)))
    Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/{ROOT.name}/'
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path=args.chromium_exe, args=['--no-sandbox'])
            try:
                for width in (1280, 375):
                    for fault in ('none', 'missing-css', 'stale-css', 'missing-bootstrap', 'missing-part', 'html-part'):
                        context = browser.new_context(viewport={'width':width, 'height':800})
                        try:
                            context.route('https://**/*', lambda route: route.abort())
                            if fault == 'missing-css': context.route('**/mathreader.css?*', lambda r: r.fulfill(status=404, body='Not found'))
                            if fault == 'stale-css': context.route('**/mathreader.css?*', lambda r: r.fulfill(content_type='text/css', body=':root { --mathreader-css-release: 498; }'))
                            if fault == 'missing-bootstrap': context.route('**/mathreader.js?*', lambda r: r.fulfill(status=404, body='Not found'))
                            if fault == 'missing-part': context.route('**/js/00-core.js?*', lambda r: r.fulfill(status=404, body='Not found'))
                            if fault == 'html-part': context.route('**/js/00-core.js?*', lambda r: r.fulfill(content_type='text/html', body='<html>Not found</html>'))
                            page = context.new_page()
                            errors = []
                            page.on('pageerror', lambda e: errors.append(str(e)))
                            page.goto(url, wait_until='domcontentloaded', timeout=30000)
                            if fault == 'none':
                                page.wait_for_function("!document.documentElement.hasAttribute('data-reader-startup')", timeout=25000)
                                assert page.locator('#theme-button').is_visible()
                                assert not page.locator('#reader-startup').is_visible()
                                assert not errors, errors
                                page.reload(wait_until='domcontentloaded')
                                page.wait_for_function("!document.documentElement.hasAttribute('data-reader-startup')", timeout=25000)
                            else:
                                page.locator('#reader-startup-retry').wait_for(state='visible', timeout=25000)
                                assert not page.locator('#theme-button').is_visible()
                                assert page.locator('#reader-startup').is_visible()
                            print(f'{width}px {fault}: PASS')
                        finally:
                            context.close()
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()

if __name__ == '__main__':
    run()
