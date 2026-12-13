import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const guide=read('user-guide.html'),help=read('help.html'),legacy=read('tutorial.html');
const pages=['help','user-guide','expression-reference','geometry-reference','properties-reference','troubleshooting'];
test('Help offers dedicated documentation destinations',()=>{
 for(const name of pages.slice(1)) assert.ok(help.includes(`href="${name}.html"`),name);
 assert.ok(help.includes('href="user-guide.html#start"'));
});
test('Legacy tutorial bookmarks resolve to published destinations',()=>{
 const routes=JSON.parse(legacy.match(/const routes=(\{.*?\});const key=/s)[1]);
 for(const id of ['start','workspace','geometry','syntax','plots2d','plots3d','settings','shortcuts','limits']) assert.ok(routes[id],id);
 for(const target of Object.values(routes)){
  const [file,id]=target.split('#'); const html=read(file);
  if(id) assert.ok(html.includes(`id="${id}"`),target);
 }
});
test('Guide chapter navigation covers all chapters without duplicates',()=>{
 const ids=[...guide.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(m=>m[1]);
 const nav=guide.match(/<nav[^>]*>([\s\S]*?)<\/nav>/)[1];
 const targets=[...nav.matchAll(/href="#([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(new Set(targets),new Set(ids)); assert.equal(targets.length,new Set(targets).size);
});
test('All help pages use shared language and theme controls',()=>{
 const preferences=read('docs/reference/documentation-preferences.js'),controls=read('docs/reference/documentation-controls.js');
 for(const name of pages){const html=read(name+'.html'); for(const marker of ['id="theme-switch"','id="lang-switch"','documentation-preferences.js','documentation-controls.js','documentation.css']) assert.ok(html.includes(marker),name+': '+marker);}
 for(const marker of ['shaoda-language','shaoda-theme','mathillustrator-layout-v1','mathillustrator-ui-v1']) assert.ok((preferences+controls).includes(marker),marker);
 assert.match(controls,/localStorage\.setItem\('shaoda-language',lang\)/);
 assert.match(controls,/localStorage\.setItem\('shaoda-theme',theme\)/);
});
test('Guide does not display release history or resurrect the gallery',()=>{
 const visible=guide.replace(/<[^>]*>/g,' ');
 assert.doesNotMatch(visible,/\bround\s*\d+\b|\b(?:regression|release notes|changelog)\b/i);
 assert.doesNotMatch(guide,/[?&]example=|class="gallery"/);
});
test('Editor Help and compact language control remain available',()=>{
 const editor=read('index.html'),css=read('style.css');
 assert.match(editor,/id="help"/);
 assert.match(editor,/<option value="en">EN<\/option><option value="zh">中文<\/option>/);
 assert.match(css,/\.header-language-control #ui-language\{[^}]*min-width:0;[^}]*width:32px/);
 const toolsPath=new URL('../../tools.html',import.meta.url);
 if(existsSync(toolsPath))assert.doesNotMatch(readFileSync(toolsPath,'utf8'),/href="mathillustrator\/tutorial\.html"/);
});
