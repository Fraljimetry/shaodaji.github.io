"""Regression for mobile guide table word breaking and local scrolling."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import launch_portable_browser

ROOT = Path(__file__).resolve().parents[1]

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        for width in (320, 375, 390, 430, 768, 1440):
            page = browser.new_page(viewport={'width': width, 'height': 850},
                                    is_mobile=width < 500, has_touch=width < 500)
            page.set_content((ROOT / 'tutorial.html').read_text(encoding='utf-8'))
            for lang in ('en', 'zh'):
                if page.locator('html').get_attribute('data-lang') != lang:
                    page.locator('#lang-switch').click()
                result = page.evaluate('''() => {
                  const tables = [...document.querySelectorAll('.article table')].filter(t => t.offsetWidth);
                  const failures = [];
                  for (const t of tables) {
                    const w = t.parentElement;
                    if (!w.matches('.guide-table-wrap,.constructor-table-wrap')) failures.push('missing wrapper');
                    if (w.clientWidth > innerWidth || w.getBoundingClientRect().right > innerWidth + 1) failures.push('wrapper overflow');
                    if (t.offsetWidth > w.clientWidth + 1) {
                      w.scrollLeft = 10000;
                      if (w.scrollLeft < 1) failures.push('cannot scroll');
                      w.scrollLeft = 0;
                    }
                    if (innerWidth <= 900) for (const cell of t.querySelectorAll('th,td,td code')) {
                      const s = getComputedStyle(cell);
                      if (s.overflowWrap !== 'normal' || s.wordBreak !== 'normal') failures.push('word splitting');
                    }
                  }
                  return {count:tables.length, failures, pageWidth:document.documentElement.scrollWidth, viewport:innerWidth};
                }''')
                assert result['count'] == 6, result
                assert not result['failures'], result
                assert result['pageWidth'] <= result['viewport'] + 1, result
                print(f'{width}px {lang}: {result["count"]} tables PASS', flush=True)
            page.close()
    finally:
        browser.close()
