"""Isolated real-browser gallery startup race; mocked URL and controlled fetch, not navigation."""
import json
from playwright.sync_api import sync_playwright, expect
from browser_smoke import ROOT, inline_html, launch_portable_browser, cmd


def run():
    gallery = json.loads((ROOT / 'examples/gallery-golden-ratio.json').read_text())
    with sync_playwright() as pw:
        browser = launch_portable_browser(pw)
        try:
            for scenario in ('gallery-success', 'newer-file', 'newer-edit', 'pagehide'):
                page = browser.new_page(viewport={'width':1440,'height':900})
                errors = []
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.on('dialog', lambda d: d.accept())
                # No real navigation: intercept only the startup query and gallery URL.
                page.evaluate('''payload=>{
                    const Params=window.URLSearchParams, fetchOriginal=window.fetch.bind(window);
                    window.URLSearchParams=class extends Params {constructor(value){super(value===location.search?'?example=golden-ratio':value)}};
                    history.replaceState=()=>{};
                    window.fetch=(url,options)=>{
                        if(url!=='examples/gallery-golden-ratio.json')return fetchOriginal(url,options);
                        window.galleryRequested=true;
                        return new Promise(resolve=>{window.releaseGallery=()=>resolve({ok:true,json:async()=>payload})});
                    };
                }''',gallery)
                page.set_content(inline_html(legacy_search_expanded=False,expose_state=True),wait_until='load')
                page.wait_for_function('window.galleryRequested===true')
                state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))
                if scenario=='newer-file':
                    project=state();project['meta']['title']='Newer explicit file'
                    page.locator('#open-file').set_input_files({'name':'newer.json','mimeType':'application/json','buffer':json.dumps(project).encode()})
                    page.wait_for_function("JSON.parse(window.__round36Snapshot()).meta.title==='Newer explicit file'")
                elif scenario=='newer-edit':
                    cmd(page,'A=(2,3)')
                    assert len(state()['objects'])==1
                elif scenario=='pagehide':
                    page.evaluate("window.dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}))")
                before=state()
                page.evaluate('releaseGallery()')
                if scenario=='gallery-success':
                    page.wait_for_function('JSON.parse(window.__round36Snapshot()).meta.title===%s'%json.dumps(gallery['meta']['title']))
                    assert len(state()['objects'])==len(gallery['objects'])
                else:
                    # Two render turns after the Promise microtasks settle.
                    page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
                    assert state()==before,(scenario,state()['meta'])
                    if scenario=='newer-edit':expect(page.locator('#toast')).to_contain_text('Project changed while loading example')
                assert not errors,(scenario,errors)
                print('Gallery race verified:',scenario,flush=True)
                page.close()
            print('PASS gallery startup, supersession, edit and pagehide',flush=True)
        finally:browser.close()

if __name__=='__main__':run()
