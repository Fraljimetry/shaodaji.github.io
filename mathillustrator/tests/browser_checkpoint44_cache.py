"""Real browser execution of locus cache lifetime and shared artifact metadata.
The injected probe controls internal gesture/playback state deterministically;
it does not claim physical pointer or real-time animation coverage.
"""
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, launch_portable_browser

html=inline_html(legacy_search_expanded=False)
needle='initialise();\n</script>'
assert html.count(needle)==1
html=html.replace(needle, r'''initialise();
window.cacheLifetimeProbe=()=>{
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 doc=newDoc();
 const a=addPoint(doc,[0,0]),b=addPoint(doc,[4,0]);
 const segment=append(doc,{type:'segment',refs:[a.id,b.id]});
 const driver=append(doc,{type:'pointOnObject',refs:[segment.id],parameter:.5});
 const target=append(doc,{type:'midpoint',refs:[a.id,driver.id]});
 const locus=append(doc,{type:'locus',refs:[target.id,driver.id]});
 validateDoc(doc);
 const last=points=>points.at(-1)[0];
 const initial=r50Locus(locus);
 assert(initial.length===129&&last(initial)===2,'initial locus geometry');
 assert(r50Locus(locus)===initial,'committed cache hit');
 // Gesture previews must not replace the committed cache, even for slider edits.
 drag={kind:'slider'};b.xy=[8,0];
 assert(last(r50Locus(locus))===4,'slider gesture returned stale locus');
 b.xy=[4,0];drag=null;
 assert(r50Locus(locus)===initial,'gesture polluted committed cache');
 // Playback can change live coordinates without a document revision increment.
 playingSliders.set('probe',{});b.xy=[10,0];
 assert(last(r50Locus(locus))===5,'animation returned stale locus');
 b.xy=[12,0];assert(last(r50Locus(locus))===6,'animation reused stale preview');
 playingSliders.clear();documentRevision++;
 const committed=r50Locus(locus);
 assert(last(committed)===6&&locusCache.stats().entries===1,'old revision retained');
 // A cancellation/replacement may alter generation independently of revision.
 b.xy=[4,0];documentGeneration++;
 assert(last(r50Locus(locus))===2,'generation rollback returned stale samples');
 for(let i=0;i<24;i++)r50Locus({...locus,id:'probe'+i});
 assert(locusCache.stats().entries===16&&locusCache.stats().weight===16*129,'locus cache exceeded bound');
 assert(last(r50Locus(locus))===2,'evicted locus did not recompute');
 const artifact=plotCache.get('probe',()=>({content:'M0 0',anchor:[1,2],limited:true}));
 assert(plotCache.get('probe',()=>{throw Error('resampled artifact');})===artifact,'plot artifact cache miss');
 assert(artifact.anchor[0]===1&&artifact.anchor[1]===2&&artifact.limited,'lost artifact metadata');
 return locusCache.stats();
};
</script>''')
with sync_playwright() as pw:
    browser=launch_portable_browser(pw)
    try:
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(html,wait_until='load')
        page.wait_for_function('typeof window.cacheLifetimeProbe === "function"')
        print('CP44-45 cache lifetime:',page.evaluate('cacheLifetimeProbe()'),flush=True)
        assert not errors,errors
    finally:browser.close()
print('PASS cache lifetime, eviction and plot artifact metadata',flush=True)
