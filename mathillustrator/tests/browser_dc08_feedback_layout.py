"""Feedback layout stress: injected representative text, not operation replay."""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser
with sync_playwright() as pw:
 b=launch_portable_browser(pw)
 p=b.new_page(viewport={'width':1440,'height':900})
 p.set_content(inline_html(expose_state=True),wait_until='load')
 for w in (320,390,430,768,1440):
  p.set_viewport_size({'width':w,'height':900})
  for lang in ('en','zh'):
   p.locator('#ui-language').select_option(lang)
   for retry in (False,True):
    res=p.evaluate('''({lang,retry})=>{const e=document.querySelector('#render-info'),t=document.querySelector('#toast'),r=document.querySelector('#retry-autosave');e.classList.add('plot-limit');e.textContent=lang==='en'?'20 objects · 149.7 ms · PLOT LIMIT: zoom in or reduce Detail':'20 个对象 · 149.7 毫秒 · 绘图达到上限：请放大视图或降低精度';r.hidden=!retry;t.textContent=(lang==='en'?'Cannot delete t — used by 3D objects: ':'无法删除 t，以下三维对象正在使用它：')+'A'.repeat(150)+'。';t.classList.add('visible');return [e.scrollWidth<=e.clientWidth+1,e.scrollHeight<=e.clientHeight+1,e.getBoundingClientRect().width>0,t.scrollWidth<=t.clientWidth+1,t.getBoundingClientRect().left>=0,t.getBoundingClientRect().right<=innerWidth]}''',{'lang':lang,'retry':retry})
    assert all(res),(w,lang,retry,res)
    print(w,lang,retry,res,flush=True)
 b.close()
