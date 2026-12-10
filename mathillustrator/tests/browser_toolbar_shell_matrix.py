"""Actual browser layout of non-geometry tools and application shell."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

MEASURE = '''()=>{
 const rect=e=>e.getBoundingClientRect(), visible=e=>e.getClientRects().length>0;
 const within=(a,b)=>a.left>=b.left-1&&a.right<=b.right+1&&a.top>=b.top-1&&a.bottom<=b.bottom+1;
 const issues=[];let checks=0;
 const check=(ok,label)=>{checks++;if(!ok)issues.push(label)};
 const font=e=>{const s=getComputedStyle(e);return [s.fontFamily,s.fontSize,s.fontWeight].join('|')};
 const groups=[...document.querySelectorAll('.toolgroup')].filter(visible);
 const headings=groups.map(e=>e.querySelector('h3 .section-toggle'));
 check(headings.every(e=>e&&font(e)===font(headings[0])), 'module heading font parity');
 const tools=[...document.querySelectorAll('#basic-tools .tool,#diagram-tools .tool,#spatial-basic-tools .tool')].filter(visible);
 const geometry=[...document.querySelectorAll('#construction-tools .tool span,#geometry3d-palette .tool span')].find(visible);
 for(const e of tools){
  const label=e.querySelector('span'),glyph=e.querySelector('svg'),b=rect(e);
  check(within(b,rect(e.closest('.toolgrid'))),'tool grid '+e.textContent);
  check(font(label)===font(geometry),'tool font '+e.textContent);
  const range=document.createRange();range.selectNodeContents(label);
  check([...range.getClientRects()].every(r=>within(r,b)),'tool caption '+e.textContent);
  check(rect(glyph).bottom<=rect(label).top+1,'tool glyph '+e.textContent);
 }
 for(const e of document.querySelectorAll('.appbar button,.header-language-control,.stage-actions button')){
  if(!visible(e))continue;
  const b=rect(e), parent=rect(e.closest('.appbar,.stage'));
  check(within(b,parent),'shell control '+e.id);
  if(e.matches('button'))check(!!(e.getAttribute('aria-label')||e.textContent.trim()),'accessible name '+e.id);
  if(matchMedia('(max-width:700px), (pointer:coarse)').matches)check(b.width>=43.9&&b.height>=43.9,'touch size '+e.id);
 }
 const mode=document.querySelector('#mode-label'), actions=document.querySelector('.stage-actions>div');
 check(within(rect(mode),rect(mode.closest('.stage'))),'mode label bounds');
 const m=rect(mode),a=rect(actions);
 check(m.right<=a.left+1||m.left>=a.right-1||m.bottom<=a.top+1||m.top>=a.bottom-1,'mode/control overlap');
 check(document.documentElement.scrollWidth<=innerWidth+1,'document overflow');
 return {issues,checks,tools:tools.length};
}'''

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        total=0; configurations=0
        for width,height,touch in [(1440,900,False),(768,900,False),(390,844,True),(320,640,True),(844,390,True),(360,480,True)]:
            page=browser.new_page(viewport={'width':width,'height':height},has_touch=touch)
            errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.set_content(inline_html(legacy_search_expanded=False),wait_until='load')
            if touch: page.locator('#right-collapse').tap()
            for panel in ('default','narrow','wide') if width==1440 else ('default',):
                if panel!='default':page.locator('#right-resizer').press('Home' if panel=='narrow' else 'End')
                for lang in ('en','zh'):
                    page.locator('#ui-language').select_option(lang,force=True)
                    for spatial in (False,True):
                        toggle=page.locator('#scene3d-enable')
                        if toggle.is_checked()!=spatial:toggle.click()
                        result=page.evaluate(MEASURE)
                        assert result['tools']==(3 if spatial else 6),result
                        assert not result['issues'],(width,height,touch,panel,lang,spatial,result['issues'])
                        total+=result['checks'];configurations+=1
            assert not errors,errors
            page.close()
        print(f'PASS: {total} shell and toolbar assertions across {configurations} configurations')
    finally:browser.close()
