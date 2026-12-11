"""Actual export resource accounting on success and interrupted raster encoding."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser


def run():
    with sync_playwright() as pw:
        browser = launch_portable_browser(pw)
        try:
            page = browser.new_page(viewport={'width': 1000, 'height': 800}, accept_downloads=True)
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
            page.locator('#command').fill('x^2')
            page.locator('#command-form button').click()
            page.evaluate('''() => {
                const create=URL.createObjectURL.bind(URL), revoke=URL.revokeObjectURL.bind(URL), encode=HTMLCanvasElement.prototype.toBlob;
                window.liveURLs=new Set(); window.encodedCanvases=[]; window.pendingEncode=null;
                URL.createObjectURL=(blob)=>{const url=create(blob);liveURLs.add(url);return url;};
                URL.revokeObjectURL=(url)=>{liveURLs.delete(url);return revoke(url);};
                HTMLCanvasElement.prototype.toBlob=function(cb,...args){encodedCanvases.push(this); if(window.delayEncode){window.pendingEncode=()=>encode.call(this,cb,...args);}else encode.call(this,cb,...args);};
            }''')
            for i in range(3):
                page.locator('#export-open').click()
                with page.expect_download() as download:
                    page.locator('#export-options button', has_text='PNG').click()
                assert download.value.suggested_filename.endswith('.png')
                page.wait_for_function('liveURLs.size===0')
                assert page.evaluate('encodedCanvases.every(c=>c.width===0&&c.height===0)')
                assert page.evaluate('!document.querySelector("a[download]")')
                if page.locator('#export-menu').is_visible(): page.locator('#export-close').click()
            page.evaluate('window.delayEncode=true')
            page.locator('#export-open').click()
            page.locator('#export-options button', has_text='PNG').click()
            page.wait_for_function('pendingEncode!==null')
            page.locator('#export-close').click()
            page.evaluate('pendingEncode()')
            page.wait_for_function('liveURLs.size===0 && encodedCanvases.every(c=>c.width===0&&c.height===0)')
            assert page.evaluate('encodedCanvases.length===4 && !document.querySelector("a[download]")')
            assert not errors, errors
            print('PASS 3 successful raster exports and 1 canceled export release all tracked URLs, canvases and anchors', flush=True)
        finally:
            browser.close()


if __name__ == '__main__': run()
