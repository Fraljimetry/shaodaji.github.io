"""Round 1218 documentation touch targets and historical table containment."""
from pathlib import Path
import re
from playwright.sync_api import sync_playwright
from browser_smoke import launch_portable_browser
ROOT=Path(__file__).resolve().parents[1]

def markup(path):
    html=path.read_text(encoding='utf8')
    html=re.sub(r'<link[^>]*rel="stylesheet"[^>]*href="([^"?]+)(?:\?[^" ]*)?"[^>]*>',lambda m:'<style>'+(path.parent/m[1]).read_text(encoding='utf8')+'</style>',html)
    return re.sub(r'<script src="([^"?]+)(?:\?[^" ]*)?"></script>',lambda m:'<script>'+(path.parent/m[1]).read_text(encoding='utf8')+'</script>',html)

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    page=browser.new_page(has_touch=True)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    count=0
    for name in ('expression-reference.html','properties-reference.html','geometry-reference.html','help.html','troubleshooting.html','user-guide.html','docs/reference/tutorial-extended.html'):
        for width,height in ((320,640),(390,844),(844,390),(1440,900)):
            page.set_viewport_size({'width':width,'height':height})
            page.set_content(markup(ROOT/name),wait_until='domcontentloaded')
            for lang in ('en','zh') if page.locator('#lang-switch').count() else ('en',):
                if page.locator('#lang-switch').count() and page.locator('html').get_attribute('data-lang')!=lang:
                    page.locator('#lang-switch').click()
                result=page.evaluate('''()=>({overflow:document.documentElement.scrollWidth>innerWidth+1,targets:[...document.querySelectorAll('.head-actions>a,.head-actions>button,.ref-copy,.grammar-links a,.guide-filter input,.ref-search input')].filter(e=>e.getClientRects().length).map(e=>({w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height,left:e.getBoundingClientRect().left,right:e.getBoundingClientRect().right,tag:e.tagName})),tables:[...document.querySelectorAll('.historical-table-wrap')].map(e=>({w:e.clientWidth,scroll:e.scrollWidth,right:e.getBoundingClientRect().right,overflow:getComputedStyle(e).overflowX}))})''')
                assert not result['overflow'],(name,width,lang,result)
                if width<=900:
                    assert all(t['h']>=43.9 and t['left']>=-1 and t['right']<=width+1 for t in result['targets']), (name,width,lang,result)
                    assert all(t['w']>=43.9 for t in result['targets'] if t['tag']=='BUTTON'),(name,width,lang,result)
                if 'tutorial-extended' in name:
                    assert len(result['tables'])==2 and all(t['right']<=width+1 and t['overflow']=='auto' for t in result['tables']),result
                    if width<=390: assert all(t['scroll']>t['w'] for t in result['tables']),result
                count+=1
        print('PASS',name,flush=True)
    assert not errors,errors
    print(f'{count} layout cases passed',flush=True)
    browser.close()
