"""Failure-path resource disposal, corrupt backup preservation and competing imports."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import inline_html, launch_portable_browser, cmd

with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('dialog',lambda d:d.accept())
        page.evaluate('''()=>{const bag=new Map([['mathillustrator-project-v1','']]);Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>bag.has(k)?bag.get(k):null,setItem:(k,v)=>bag.set(k,String(v))}})}''')
        page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
        expect(page.locator('#conflict-banner')).to_be_visible()
        cmd(page,'A=(0,0)')
        page.wait_for_timeout(600)
        assert page.evaluate("localStorage.getItem('mathillustrator-project-v1')")==''
        print('CP36: empty corrupt backup preserved despite edit',flush=True)
        page.evaluate('''()=>{window.revoked=[];const create=URL.createObjectURL.bind(URL),revoke=URL.revokeObjectURL.bind(URL);URL.createObjectURL=b=>{window.created=create(b);return window.created};URL.revokeObjectURL=u=>{revoked.push(u);revoke(u)};window.originalClick=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){throw Error('injected click failure')}}''')
        assert page.evaluate('''()=>{try{document.getElementById('save').onclick();return false}catch(e){return e.message==='injected click failure'}finally{HTMLAnchorElement.prototype.click=originalClick}}''')
        assert page.evaluate('revoked.includes(created)&&!document.querySelector("a[href=\\\""+created+"\\\"]")')
        print('CP35: failed download releases URL and temporary anchor',flush=True)
        before=json.loads(page.evaluate('window.__round36Snapshot()'))
        first=json.loads(json.dumps(before));first['meta']['title']='obsolete'
        second=json.loads(json.dumps(before));second['meta']['title']='newest'
        page.evaluate('''([first,second])=>{const input=document.getElementById('open-file');window.pending=[];const fake=(payload)=>{let resolve;const promise=new Promise(r=>resolve=r);pending.push(()=>resolve(JSON.stringify(payload)));return {size:100,text:()=>promise}};const event=(f)=>({target:{files:[f],value:'test'}});window.first=input.onchange(event(fake(first)));window.second=input.onchange(event(fake(second)));}''',[first,second])
        page.evaluate('pending[0]()')
        page.evaluate('first')
        assert json.loads(page.evaluate('window.__round36Snapshot()'))==before
        page.evaluate('pending[1]()')
        page.evaluate('second')
        assert json.loads(page.evaluate('window.__round36Snapshot()'))['meta']['title']=='newest'
        # A newer malformed request also supersedes an older valid request.
        page.evaluate('''p=>{const input=document.getElementById('open-file');let resolve;window.oldImport=input.onchange({target:{files:[{size:1,text:()=>new Promise(r=>resolve=r)}],value:'x'}});window.finishOld=()=>resolve(JSON.stringify(p));window.badImport=input.onchange({target:{files:[{size:1,text:async()=>'{'}],value:'y'}})}''',first)
        page.evaluate('badImport');page.evaluate('finishOld()');page.evaluate('oldImport')
        assert json.loads(page.evaluate('window.__round36Snapshot()'))['meta']['title']=='newest'
        expect(page.locator('#toast')).to_contain_text('Open failed')
        # A page entering the back/forward cache must not resume an old import.
        page.evaluate('''p=>{let resolve;window.hiddenImport=document.getElementById('open-file').onchange({target:{files:[{size:1,text:()=>new Promise(r=>resolve=r)}],value:'x'}});window.finishHidden=()=>resolve(JSON.stringify(p));window.dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}));}''',first)
        page.evaluate('finishHidden()');page.evaluate('hiddenImport')
        assert json.loads(page.evaluate('window.__round36Snapshot()'))['meta']['title']=='newest'
        box=page.locator('#unified-algebra-input');box.fill('a = Slider(0, 10, 0.1, 1, 0.5, periodic)');box.press('Enter')
        play=page.locator('#objects [data-slider="a"] .slider-play-toggle');play.click()
        page.wait_for_function("JSON.parse(window.__round36Snapshot()).algebra.sliders[0].value!==1")
        page.evaluate("window.dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}))")
        stopped=page.evaluate('window.__round36Snapshot()');page.wait_for_timeout(250)
        assert page.evaluate('window.__round36Snapshot()')==stopped
        assert play.get_attribute('aria-label')=='Play slider a'
        page.locator('#undo').click()
        assert json.loads(page.evaluate('window.__round36Snapshot()'))['algebra']['sliders'][0]['value']==1
        print('CP38: pagehide invalidates pending import and commits playback boundary',flush=True)
        assert not errors,errors
        print('CP37: overlapping reads and malformed replacement preserve newest intent',flush=True)
    finally:browser.close()
print('PASS failure-path cleanup, storage, import and page lifecycle',flush=True)
