"""Freeze approved Geometry toolbar SVGs, order and theme-independent markup."""
import hashlib
import json
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_chromium

# SHA-256 of ordered tool IDs and normalized SVG DOM, independently per dimension.
EXPECTED = {'planar': '81883dc6086ab627ac46a656c60011241c0ce63441714637eb63b10424a63037', 'spatial': '47b8d8416bd5713ce2fc01b3013d275106c6f29a6eb4f6cc2d24c9202205928a'}
with sync_playwright() as pw:
    browser = launch_chromium(pw)
    try:
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.set_content(inline_html(), wait_until='load')
        def snapshot(selector, attr, count):
            entries = page.locator(selector).evaluate_all('''(els, attr) => els.map(e => {
                const svg=e.querySelector('svg');
                if(!svg || !svg.children.length) throw Error('Missing glyph: '+e.getAttribute(attr));
                const tree=n=>[n.localName,[...n.attributes].map(a=>[a.name,a.value]).sort((a,b)=>a[0].localeCompare(b[0])),[...n.children].map(tree)];
                return [e.getAttribute(attr),tree(svg)];
            })''', attr)
            assert len(entries) == count, (selector,len(entries))
            assert len({e[0] for e in entries}) == count, 'Duplicate tool IDs'
            return hashlib.sha256(json.dumps(entries,separators=(',',':')).encode()).hexdigest()
        for theme in ('light','dark'):
            if page.locator('html').get_attribute('data-theme') != theme:
                page.locator('#header-theme').click()
            assert page.locator('html').get_attribute('data-theme') == theme
            actual = {'planar': snapshot('#construction-tools [data-tool-choice]', 'data-tool-choice',43)}
            page.locator('#scene3d-enable').check()
            actual['spatial'] = snapshot('#geometry3d-palette [data-spatial-tool]', 'data-spatial-tool',53)
            page.locator('#scene3d-enable').uncheck()
            print(theme, actual)
            assert actual == EXPECTED, (theme,actual)
    finally:
        browser.close()
