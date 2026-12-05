"""Browser geometry checks of actual shell and dynamically generated row styles."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'regression_tools'))
from p0_browser import inline_shell_browser

def run():
    count = 0
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
        for width in (320, 360, 390, 430, 768, 860):
            context = browser.new_context(viewport={'width':width,'height':667}, is_mobile=True, has_touch=True, reduced_motion='reduce')
            page = context.new_page()
            inline_shell_browser(page, ROOT, None)
            for ident in ('help-button','theme-button','language-button'):
                b = page.locator('#'+ident).bounding_box()
                assert b['width'] >= 44 and b['height'] >= 44, (width,ident,b)
                assert b['x'] >= 0 and b['x']+b['width'] <= width+1, (width,ident,b)
                count += 2
            page.locator('#mobile-left-toggle').tap()
            # Test row CSS independently of document indexing, which requires PDF.js.
            metrics = page.evaluate('''() => {const s=document.getElementById('left-sidebar');const row=document.createElement('div');row.className='outline-edit-row';row.innerHTML='<button class="equation-index-item">(1)</button><button class="outline-overflow-button">…</button>';s.append(row);const r=[...row.children].map(e=>({w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height}));row.remove();return r;}''')
            assert metrics[0]['h'] >= 44 and metrics[1]['h'] >= 44 and metrics[1]['w'] >= 44, (width,metrics)
            count += 1
            page.locator('#mobile-left-close').tap()
            assert not page.locator('#reader-shell').evaluate("e=>e.classList.contains('mobile-left-open')")
            count += 1
            context.close()
        browser.close()
    print(f'{count} mobile target assertions passed')
if __name__ == '__main__': run()
