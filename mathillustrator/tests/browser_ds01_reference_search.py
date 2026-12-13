from pathlib import Path
import re
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
def inline(name):
    html = (root / (name + '.html')).read_text()
    html = re.sub(r'<link rel="stylesheet" href="(docs/reference/[^"?]+)(?:\?[^\"]*)?">', lambda m: '<style>' + (root / m[1]).read_text() + '</style>', html)
    return re.sub(r'<script src="(docs/reference/[^"?]+)(?:\?[^\"]*)?"></script>', lambda m: '<script>' + (root / m[1]).read_text() + '</script>', html)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    count = 0
    for name, query in [('expression-reference', 'intersect'), ('geometry-reference', 'intersect'), ('properties-reference', 'lock'), ('troubleshooting', 'plot')]:
        page.set_content(inline(name))
        q = page.locator('#ref-query')
        for lang in ['en', 'zh']:
            if page.locator('html').get_attribute('data-lang') != lang:
                page.locator('#lang-switch').click()
            for theme in ['light', 'dark']:
                if page.locator('html').get_attribute('data-theme') != theme:
                    page.locator('#theme-switch').click()
                for width in [320, 390, 768, 1440]:
                    page.set_viewport_size({'width': width, 'height': 850})
                    q.fill(query if lang == 'en' or name == 'expression-reference' else {'geometry-reference':'交','properties-reference':'锁','troubleshooting':'绘'}[name])
                    page.wait_for_timeout(20)
                    assert page.locator('main section:visible').count() == 0
                    assert page.locator('.ref-result:visible').count() > 0, (name,lang)
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (name,lang,width)
                    assert page.locator('.ref-result table').count() == 0
                    if name == 'expression-reference':
                        first = page.locator('.ref-result').first.inner_text().lower()
                        assert 'intersect' in first, first
                        assert not page.locator('.ref-result').filter(has_text=re.compile(r'^.*Segment\(A,B\)\s*Segment\s*$',re.S)).count()
                    q.fill('zzzz-no-match-zzzz')
                    assert page.locator('.ref-result').count() == 0
                    q.press('Escape')
                    assert page.locator('main section:visible').count() > 0
                    assert page.locator('.ref-results:visible').count() == 0
                    assert page.locator('tr[hidden]').count() == 0
                    count += 1
        print(name, 'passed', flush=True)
    assert not errors, errors
    print(count, 'active-search layout cases passed')
    browser.close()
