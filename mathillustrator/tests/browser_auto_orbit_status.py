"""Auto rotation keeps the last completed frame status until the next frame."""
import os
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html

with sync_playwright() as pw:
    browser = pw.chromium.launch(headless=True, executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM', '/usr/bin/chromium'), args=['--no-sandbox'])
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.set_content(inline_html(legacy_search_expanded=False, expose_state=True), wait_until='load')
        page.locator('#scene3d-enable').check()
        page.locator('#plot-mode').select_option('surface3d')
        page.locator('#command').fill('sin(x)*cos(y)')
        page.locator('#command').press('Enter')
        page.wait_for_function("document.querySelector('#render-info').textContent.includes('ms')")
        button = page.locator('#auto-orbit')
        for language, fast in [('en', True), ('zh', True), ('en', False)]:
            page.locator('#ui-language').select_option(language)
            page.locator('#fast-3d-orbit').evaluate('(el, fast) => {el.checked=fast; el.dispatchEvent(new Event("change"));}', fast)
            page.wait_for_function("/ms|毫秒/.test(document.querySelector('#render-info').textContent)")
            page.evaluate('''() => {
                window.statusChanges = [];
                window.statusObserver = new MutationObserver(records => {
                    for (const record of records) {
                        for (const node of record.addedNodes) window.statusChanges.push(node.textContent);
                    }
                });
                window.statusObserver.observe(document.querySelector('#render-info'), {childList:true});
            }''')
            button.click()
            page.wait_for_timeout(1000)
            changes = page.evaluate('() => {window.statusObserver.disconnect(); return window.statusChanges;}')
            assert any('ms' in s or '毫秒' in s for s in changes), changes
            assert not any('rendering' in s or '正在渲染' in s for s in changes), changes
            button.click()
            page.wait_for_function("/ms|毫秒/.test(document.querySelector('#render-info').textContent)")
        print('AUTO_ORBIT_STATUS_PASS: English, Chinese, preview and full quality')
    finally:
        browser.close()
