from pathlib import Path
import re
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
html = (root / 'geometry-reference.html').read_text(encoding='utf-8')
html = re.sub(r'<link rel="stylesheet" href="(docs/reference/[^"?]+)(?:\?[^"\n]*)?">', lambda m: '<style>' + (root / m[1]).read_text(encoding='utf-8') + '</style>', html)
html = re.sub(r'<script src="(docs/reference/[^"?]+)(?:\?[^"\n]*)?"></script>', lambda m: '<script>' + (root / m[1]).read_text(encoding='utf-8') + '</script>', html)
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_content(html)
    assert page.locator('[data-tool^="planar:"]').count() == 43
    assert page.locator('[data-tool^="spatial:"]').count() == 53
    assert page.locator('[data-tool] .tool-arguments').count() == 96
    assert page.locator('[data-tool] .tool-syntax').count() == 95
    assert page.locator('[data-tool] a[href^="expression-reference.html"]').count() == 0
    q = page.locator('#ref-query')
    count = 0
    for lang in ['en', 'zh']:
        if page.locator('html').get_attribute('data-lang') != lang:
            page.locator('#lang-switch').click()
        for width in [320, 390, 1440]:
            page.set_viewport_size({'width': width, 'height': 850})
            for query, tool, signature in [('2d divide', 'planar:midpoint', 'Divide(A, B, fraction=0.3)'), ('3d pointonplot', 'spatial:pointOnObject', 'PointOnPlot(1, t)'), ('3d axialreflection', 'spatial:reflection', 'AxialReflection(A, L)'), ('2d circlediameter', 'planar:circle', 'CircleDiameter(A, B)')]:
                q.fill(query)
                result = page.locator('.ref-result').first
                assert result.locator(f'[data-tool="{tool}"]').count() == 1, (lang, width, query, result.inner_text())
                assert signature in result.inner_text()
                assert result.locator('.tool-arguments .lang.' + lang).last.is_visible()
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (lang, width, query)
                result.locator('.ref-result-context').click()
                assert q.input_value() == ''
                assert page.locator(f'[data-tool="{tool}"] .tool-syntax').is_visible()
                count += 1
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (lang, width, 'unfiltered')
    assert not errors, errors
    print(f'96 entries verified; {count} bilingual responsive search/navigation cases passed')
    browser.close()
