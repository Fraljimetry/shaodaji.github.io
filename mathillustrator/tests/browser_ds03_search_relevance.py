from pathlib import Path
import re
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
html = (root / 'expression-reference.html').read_text()
html = re.sub(r'<link rel="stylesheet" href="(docs/reference/[^"?]+)(?:\?[^\"]*)?">', lambda m: '<style>' + (root / m[1]).read_text() + '</style>', html)
html = re.sub(r'<script src="(docs/reference/[^"?]+)(?:\?[^\"]*)?"></script>', lambda m: '<script>' + (root / m[1]).read_text() + '</script>', html)
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_content(html)
    q = page.locator('#ref-query')
    count = 0
    for lang in ['en', 'zh']:
        if page.locator('html').get_attribute('data-lang') != lang:
            page.locator('#lang-switch').click()
        for width in [320, 1440]:
            page.set_viewport_size({'width': width, 'height': 850})
            for query, prefix in [('2d intersect', '2D' if lang == 'en' else '二维'), ('3d intersect', '3D' if lang == 'en' else '三维')]:
                q.fill(query)
                links = page.locator('.ref-result-context')
                assert links.count() > 0, (lang, width, query)
                assert all(t.startswith(prefix) for t in links.all_inner_texts()), links.all_inner_texts()
                assert 'intersect(' in page.locator('.ref-result').first.inner_text().lower()
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
                links.first.click()
                assert q.input_value() == ''
                assert page.locator('.ref-results').is_hidden()
                assert page.locator('main section:visible').count() > 0
                count += 1
            q.fill('intersectplot')
            assert 'intersectplot(' in page.locator('.ref-result').first.inner_text().lower()
            count += 1
    assert not errors, errors
    print(f'{count} search relevance/navigation cases passed')
    browser.close()
