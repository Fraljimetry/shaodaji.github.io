"""Rendered typography and containment of object rows, menus and dialogs."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

FONT = "e=>{const s=getComputedStyle(e);return [s.fontFamily,s.fontSize,s.fontWeight,s.lineHeight]}"
DIALOG = '''selector=>{
 const root=document.querySelector(selector),r=root.getBoundingClientRect(),issues=[];
 const visible=e=>e.getClientRects().length>0;
 const horizontal=(b,a)=>b.left>=a.left-1&&b.right<=a.right+1;
 for(const e of [...root.querySelectorAll('button,textarea')].filter(visible)){
   const b=e.getBoundingClientRect();if(!horizontal(b,r))issues.push('control '+e.textContent);
   if(e.tagName==='BUTTON'){
    const range=document.createRange();range.selectNodeContents(e);
    if([...range.getClientRects()].some(t=>!horizontal(t,b)))issues.push('caption '+e.textContent);
   }
 }
 const heading=root.querySelector('.export-heading'),h=heading.getBoundingClientRect();
 for(const node of heading.childNodes)if(node.nodeType===Node.TEXT_NODE&&node.textContent.trim()){
  const range=document.createRange();range.selectNodeContents(node);
  const button=heading.querySelector('button').getBoundingClientRect();
  for(const t of range.getClientRects())if(!horizontal(t,h)||t.right>button.left+1)issues.push('dialog heading '+node.textContent);
 }
 if(r.left< -1||r.right>innerWidth+1||r.top< -1||r.bottom>innerHeight+1)issues.push('viewport');
 if(root.scrollWidth>root.clientWidth+1)issues.push('dialog horizontal scroll');
 return issues;
}'''

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        configurations=0
        for width,height,touch in [(1440,900,False),(390,844,True),(320,640,True),(844,390,True)]:
            page=browser.new_page(viewport={'width':width,'height':height},has_touch=touch)
            page.set_default_timeout(5000)
            errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.set_content(inline_html(legacy_search_expanded=False),wait_until='load')
            if not touch: page.locator('#left-resizer').press('Home')
            signatures={}
            for spatial in (False,True):
                if touch and page.locator('#command').is_visible():page.locator('#left-collapse').tap()
                toggle=page.locator('#scene3d-enable')
                if toggle.is_checked()!=spatial:
                    if touch and not toggle.is_visible():page.locator('#right-collapse').tap()
                    toggle.click()
                if touch and toggle.is_visible():page.locator('#right-collapse').tap()
                if touch and not page.locator('#command').is_visible():page.locator('#left-collapse').tap()
                entry=page.locator('#unified-algebra-input')
                if not entry.is_visible():page.locator('#object-input-toggle').click()
                entry.fill('A=(1,2,3)' if spatial else 'A=(1,2)');entry.press('Enter')
                row=page.locator('#objects-3d [data-spatial-id]' if spatial else '#objects [data-id]').first
                assert row.count()==1
                for lang in ('en','zh'):
                    page.locator('#ui-language').select_option(lang,force=True)
                    label=row.locator('.object-label strong');button=row.locator('.object-menu-toggle')
                    assert label.inner_text()=='A'
                    assert label.evaluate('e=>{const r=e.getBoundingClientRect(),p=e.closest(".object").getBoundingClientRect();return r.left>=p.left-1&&r.right<=p.right+1}')
                    sig=[label.evaluate(FONT),button.evaluate(FONT),page.locator('#properties-heading-label').evaluate(FONT)]
                    if not spatial:signatures[lang]=sig
                    else:assert signatures[lang]==sig,(width,lang,signatures[lang],sig)
                    button.press('Enter')
                    menu=page.locator('#object-action-menu');assert menu.is_visible()
                    box=menu.bounding_box();assert box['x']>=-1 and box['x']+box['width']<=width+1 and box['y']>=-1 and box['y']+box['height']<=height+1,box
                    buttons=menu.get_by_role('menuitem');assert buttons.count()==3
                    for item in buttons.all():
                        assert item.get_attribute('aria-label') and item.get_attribute('data-tooltip')
                        b=item.bounding_box();assert b['x']>=box['x']-1 and b['x']+b['width']<=box['x']+box['width']+1,b
                        if touch:assert b['width']>=43.9 and b['height']>=43.9,b
                    page.keyboard.press('Escape');assert not menu.is_visible()
                    if touch:
                        assert entry.is_visible(), 'Escape must dismiss the menu before the drawer'
                        entry.fill('sin');assert page.locator('#unified-algebra-input-suggestions').is_visible()
                        entry.press('Escape');assert not page.locator('#unified-algebra-input-suggestions').is_visible()
                        assert entry.is_visible(), 'Escape must dismiss completion before the drawer'
                        entry.fill('');entry.blur()
                        page.locator('#object-input-toggle').click()
                        search=page.locator('#object-search');search.fill('A')
                        search.press('Escape');assert search.input_value()=='' and search.is_visible()
                        page.locator('#object-input-toggle').click()
                        for opener,dialog in [('#export-open','#export-menu'),('#tikzcd-open','#tikzcd-dialog')]:
                            page.locator(opener).press('Enter')
                            assert page.locator(dialog).is_visible()
                            page.keyboard.press('Escape')
                            assert not page.locator(dialog).is_visible() and entry.is_visible(), 'Escape must dismiss the dialog before the drawer'
                        entry.dispatch_event('keydown',{'key':'Escape','isComposing':True,'bubbles':True,'cancelable':True})
                        assert entry.is_visible(), 'IME Escape must not close the drawer'
                        page.keyboard.press('Escape');assert not entry.is_visible(), 'outer drawer should close after inner controls'
                    fonts=[]
                    for opener,dialog,closer in [('#export-open','#export-menu','#export-close'),('#tikzcd-open','.tex-panel','#tikzcd-close')]:
                        page.locator(opener).click()
                        assert page.locator(dialog).is_visible()
                        issues=page.evaluate(DIALOG,dialog)
                        assert not issues,(width,height,lang,spatial,dialog,issues)
                        fonts.append(page.locator(dialog+' .export-heading').evaluate(FONT))
                        page.locator(closer).click()
                    assert fonts[0]==fonts[1],(width,lang,spatial,fonts)
                    if touch:page.locator('#left-collapse').tap()
                    configurations+=1
                if touch and page.locator('#command').is_visible():page.locator('#left-collapse').tap()
            assert not errors,errors
            page.close()
            print(f'PASS shared UI typography {width}x{height}, total {configurations}',flush=True)
        print(f'PASS: {configurations} object-row, menu and dialog typography configurations')
    finally:browser.close()
