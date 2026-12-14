(function(){
const root=document.documentElement,languageButton=document.getElementById('lang-switch'),themeButton=document.getElementById('theme-switch'),themeLabel=document.getElementById('theme-switch-label'),themeIcon=document.getElementById('theme-switch-icon');
function labels(){const zh=root.dataset.lang==='zh',next=root.dataset.theme==='dark'?'light':'dark';themeLabel.textContent=zh?(next==='light'?'浅色':'深色'):(next==='light'?'Light':'Dark');themeIcon.textContent=next==='light'?'☀':'☾';themeButton.title=zh?'切换至'+themeLabel.textContent+'主题':'Switch to '+themeLabel.textContent+' theme';themeButton.setAttribute('aria-label',themeButton.title);languageButton.title=zh?'Switch to English':'切换到简体中文';languageButton.setAttribute('aria-label',languageButton.title);}
languageButton.addEventListener('click',()=>{const lang=root.dataset.lang==='zh'?'en':'zh';root.dataset.lang=lang;root.lang=lang==='zh'?'zh-CN':'en';try{localStorage.setItem('shaoda-language',lang);}catch(e){}labels();});
themeButton.addEventListener('click',()=>{const theme=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=theme;try{localStorage.setItem('shaoda-theme',theme);}catch(e){}labels();});document.querySelectorAll('[data-ai-copy]').forEach(button=>button.addEventListener('click',async()=>{const lang=button.dataset.aiCopy,field=document.getElementById('ai-prompt-'+lang),status=document.getElementById('ai-copy-status-'+lang);try{if(!navigator.clipboard?.writeText)throw Error('Clipboard unavailable');await navigator.clipboard.writeText(field.value);status.textContent=lang==='zh'?'已复制。':'Copied.';}catch{field.focus();field.select();field.setSelectionRange(0,field.value.length);status.textContent=lang==='zh'?'提示词已选中，请手动复制。':'Prompt selected; copy it manually.';}}));window.addEventListener("storage",e=>{if(e.key===null||e.key==="shaoda-theme"||e.key==="shaoda-language"){root.dataset.theme=readSuitePreference("theme");root.dataset.lang=readSuitePreference("language");root.lang=root.dataset.lang==="zh"?"zh-CN":"en";labels();}});labels();})();

// Keep the index available without placing the whole navigation before the article on phones.
(()=>{
 const nav=document.querySelector('.layout > .nav'); if(!nav)return;
 const mobile=matchMedia('(max-width:900px)');
 const content=document.createElement('div');content.className='mobile-index-content';content.id='documentation-index-content';
 const button=document.createElement('button');button.type='button';button.className='mobile-index-toggle';button.setAttribute('aria-controls',content.id);
 const title=nav.querySelector('.nav-title');
 if(title)button.append(...Array.from(title.childNodes,x=>x.cloneNode(true)));
 else button.textContent='Index';
 const indicator=document.createElement('span');indicator.setAttribute('aria-hidden','true');indicator.textContent='▾';button.append(indicator);
 content.append(...nav.childNodes);nav.append(button,content);
 let expanded=false;
 function sync(){const open=!mobile.matches||expanded;content.hidden=!open;button.setAttribute('aria-expanded',String(open));}
 button.addEventListener('click',()=>{expanded=!expanded;sync();});
 nav.addEventListener('click',event=>{if(mobile.matches&&event.target.closest('a[href]')){expanded=false;sync();}});
 nav.addEventListener('keydown',event=>{if(mobile.matches&&expanded&&event.key==='Escape'){expanded=false;sync();button.focus();}});
 mobile.addEventListener('change',()=>{expanded=false;sync();});sync();
})();
