"""Real Chromium shell interaction; no PDF.js or physical-device claim."""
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
        for width in (320, 390, 768):
            context = browser.new_context(viewport={'width':width,'height':667}, is_mobile=True, has_touch=True, reduced_motion='reduce')
            page = context.new_page()
            inline_shell_browser(page, ROOT, None)
            for side, classes in [('left', ['outline-item','structure-item','structure-proof','equation-index-item','bibliography-citation-item','search-result','bookmark-jump','reading-trail-jump','backlink-item']), ('right', ['backlink-item'])]:
                for cls in classes + ['outline-overflow-button','bibliography-jump']:
                    page.locator(f'#mobile-{side}-toggle').tap()
                    # Inject a row into the real drawer, testing event routing independently of PDF loading.
                    result = page.evaluate('''([side,cls]) => {const shell=document.getElementById('reader-shell');const row=document.createElement('button');row.className=cls;row.textContent='Target';document.getElementById(side+'-sidebar').append(row);row.click();row.remove();return shell.classList.contains('mobile-'+side+'-open');}''',[side,cls])
                    assert result == (cls in ['outline-overflow-button','bibliography-jump']), (width, side,cls,result)
                    count += 1
                    if result: page.locator(f'#mobile-{side}-close').tap()
                page.locator(f'#mobile-{side}-toggle').tap()
                assert page.evaluate('''side=>{const s=document.getElementById('reader-shell');const row=document.createElement('button');row.className='outline-item';row.addEventListener('click',e=>e.preventDefault());document.getElementById(side+'-sidebar').append(row);row.click();row.remove();return s.classList.contains('mobile-'+side+'-open')}''',side)
                count += 1
                page.locator(f'#mobile-{side}-close').tap()
            context.close()
        browser.close()
    print(f'{count} mobile navigation assertions passed')

if __name__ == '__main__': run()
