"""Current HTTP verification; local static checks and real browser runs are distinct."""
import argparse
import json
import re
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urljoin, urlsplit
from urllib.request import urlopen

from browser_smoke import ROOT, MODULE_EDGE, launch_chromium, cmd, download


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def static_check(url):
    """Fetch actual bytes, MIME types and current cache-busted module URLs."""
    fetched = set()

    def fetch(relative, mime, base=url):
        target = urljoin(base, relative)
        path = urlsplit(target).path
        assert path.startswith('/mathillustrator/'), target
        file = ROOT / path.removeprefix('/mathillustrator/')
        if file.is_dir():
            file /= 'index.html'
        with urlopen(target, timeout=8) as response:
            assert response.status == 200, target
            assert response.headers.get_content_type() in mime, target
            data = response.read()
        assert data == file.read_bytes(), target
        fetched.add(target)
        return target, data

    _, html = fetch('', {'text/html'})
    html = html.decode()
    entry, = re.findall(r'<script type="module" src="([^"]+)"', html)
    css, = re.findall(r'<link rel="stylesheet" href="([^"]+)"', html)
    fetch(css, {'text/css'})
    js_mime = {'text/javascript', 'application/javascript'}
    fetch('./vendor/mathjax-tex-svg.js', js_mime)
    fetch('./assets/pencil-mark.svg', {'image/svg+xml'})
    fetch('./tutorial.html', {'text/html'})
    for example in sorted((ROOT / 'examples').glob('*.json')):
        _, data = fetch('examples/' + example.name, {'application/json'})
        json.loads(data)

    modules = set()

    def visit(relative, base):
        target = urljoin(base, relative)
        if target in modules:
            return
        modules.add(target)
        _, data = fetch(relative, js_mime, base)
        for edge in MODULE_EDGE.finditer(data.decode()):
            visit(edge['path'], target)

    visit(entry, url)
    paths = {urlsplit(m).path for m in modules}
    assert len(paths) == len(modules), 'Duplicate module identity: multiple URLs for one module'
    assert any(p.endswith('/plot3d.mjs') for p in paths)
    print(f'LOCAL_HTTP_STATIC_PASS: {len(fetched)} URLs, {len(modules)} module identities, exact bytes and MIME', flush=True)


def browser_check(url, engine):
    from playwright.sync_api import sync_playwright, expect
    with sync_playwright() as pw:
        browser = launch_chromium(pw) if engine == 'chromium' else getattr(pw, engine).launch()
        try:
            page = browser.new_page(viewport={'width':1440,'height':900}, accept_downloads=True)
            page.set_default_timeout(10000)
            errors, failures = [], []
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.on('requestfailed', lambda request: failures.append((request.url, request.failure)))
            page.on('response', lambda response: failures.append((response.url, response.status)) if response.status >= 400 and response.request.resource_type in {'document','script','stylesheet'} else None)
            response = page.goto(url, wait_until='load', timeout=15000)
            assert response and response.status == 200
            expect(page.locator('[data-tool-choice="point"]')).to_be_visible()
            cmd(page, 'HTTPProbe=(2,3)')
            project = json.loads(download(page, 'Save').read_text())
            assert any(o.get('name') == 'HTTPProbe' for o in project['objects']), project
            page.wait_for_function("JSON.parse(localStorage.getItem('mathillustrator-project-v1') || '{}').objects?.some(o=>o.name==='HTTPProbe')")
            page.reload(wait_until='load', timeout=15000)
            expect(page.locator('[data-tool-choice="point"]')).to_be_visible()
            assert json.loads(download(page, 'Save').read_text())['objects'] == project['objects']
            page.locator('#export-open').click()
            assert '<svg' in download(page, 'SVG').read_text()
            assert not errors and not failures, (errors, failures)
            print(f'HTTP_BROWSER_PASS: {engine} {url}', flush=True)
        finally:
            browser.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--mode', choices=['static', 'browser', 'hosted'], required=True)
    parser.add_argument('--engine', choices=['chromium','firefox','webkit'], default='chromium')
    parser.add_argument('--url', default='https://shaodaji.cc/mathillustrator/')
    args = parser.parse_args()
    if args.mode == 'hosted':
        assert args.url.startswith('https://')
        browser_check(args.url, args.engine)
    else:
        server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(ROOT.parent)))
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            url = f'http://127.0.0.1:{server.server_port}/mathillustrator/'
            (static_check(url) if args.mode == 'static' else browser_check(url, args.engine))
        finally:
            server.shutdown(); server.server_close(); thread.join(timeout=2)
