"""Rendered autocomplete typography, sizing and keyboard acceptance across layouts."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

MEASURE = '''selector => {
 const input=document.querySelector(selector), popup=document.querySelector(selector+'-suggestions');
 const a=getComputedStyle(input), p=popup.getBoundingClientRect(), f=input.getBoundingClientRect();
 const properties=['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing'];
 return {fieldWidth:f.width,popupWidth:p.width,left:p.left-f.left,right:p.right-f.right,
  font:properties.map(k=>a[k]),rows:[...popup.querySelectorAll('.input-assist-option')].map(row=>{
   const b=getComputedStyle(row), r=row.getBoundingClientRect();
   return {font:properties.map(k=>b[k]),width:r.width,height:r.height};
  })};
}'''

with sync_playwright() as pw:
    browser = launch_portable_browser(pw)
    try:
        count = 0
        for width,height,touch in [(1440,900,False),(900,800,False),(390,844,True),(320,640,True),(844,390,True)]:
            page = browser.new_page(viewport={'width':width,'height':height}, has_touch=touch)
            page.set_default_timeout(5000)
            errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.set_content(inline_html(legacy_search_expanded=False), wait_until='load')
            for lang in ('en','zh'):
                if touch and page.locator('#command').is_visible(): page.locator('#left-collapse').tap()
                page.locator('#ui-language').select_option(lang,force=True)
                for spatial in (False,True):
                    if touch and page.locator('#command').is_visible(): page.locator('#left-collapse').tap()
                    toggle=page.locator('#scene3d-enable')
                    if toggle.is_checked()!=spatial:
                        if touch and not toggle.is_visible(): page.locator('#right-collapse').tap()
                        toggle.click()
                    if touch and toggle.is_visible(): page.locator('#right-collapse').tap()
                    if touch and not page.locator('#command').is_visible(): page.locator('#left-collapse').tap()
                    for selector in ('#command','#unified-algebra-input'):
                        field=page.locator(selector)
                        if selector=='#unified-algebra-input' and not field.is_visible():
                            page.locator('#object-input-toggle').click()
                        field.fill('sin')
                        popup=page.locator(selector+'-suggestions')
                        assert popup.is_visible(),(width,lang,spatial,selector)
                        m=page.evaluate(MEASURE,selector)
                        assert m['rows'],m
                        assert abs(m['fieldWidth']-m['popupWidth'])<2 and abs(m['left'])<2 and abs(m['right'])<2,m
                        for row in m['rows']:
                            assert row['font']==m['font'],(width,lang,spatial,selector,m)
                            assert row['width']<=m['popupWidth']+1,m
                            if touch: assert row['height']>=43.9,m
                        field.press('Tab')
                        assert field.input_value().startswith('sin('),field.input_value()
                        assert not popup.is_visible()
                        field.fill(''); field.blur()
                        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
                        count+=1
            assert not errors,errors
            page.close()
        print(f'PASS: {count} bilingual expression autocomplete typography and keyboard configurations')
    finally:
        browser.close()
