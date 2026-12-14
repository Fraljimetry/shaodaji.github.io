// Run with node --experimental-vm-modules tests/startup_stale_module_graph.mjs.
// Native ES module linking, without executing DOM-dependent application code.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {SourceTextModule,createContext} from 'node:vm';
const root=new URL('../src/',import.meta.url);
const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
const version=html.match(/src="\.\/src\/app\.mjs\?(cut=round\d+)"/)[1];
const stale=[['plot_geometry.mjs','round1206','planarPlotDifferential'],['plot_modes.mjs','round1144','parseCurveExpression']];
async function link(inject){
 const context=createContext({});const modules=new Map();
 async function load(url){
  if(modules.has(url.href))return modules.get(url.href);
  let source=await readFile(url,'utf8');
  if(inject&&url.pathname.endsWith('/'+inject[0])&&url.search==='?cut='+inject[1]){
   const old=source;source=source.replace('export function '+inject[2]+'(', 'function '+inject[2]+'(');assert.notEqual(source,old);
  }
  const module=new SourceTextModule(source,{context,identifier:url.href});modules.set(url.href,module);return module;
 }
 const entry=await load(new URL('app.mjs?'+version,root));
 await entry.link((specifier,referencing)=>load(new URL(specifier,referencing.identifier)));
 assert.equal(entry.status,'linked');return modules.size;
}
for(const item of stale){
 // Prove the injected old response is actually incompatible with a native import.
 const context=createContext({});const url=new URL(item[0]+'?cut='+item[1],root);
 const source=await readFile(url,'utf8');
 const old=source.replace('export function '+item[2]+'(', 'function '+item[2]+'(');assert.notEqual(old,source);
 // Isolate the export contract from unrelated dependencies by linking the real old response's graph.
 const stub=new SourceTextModule(`import {${item[2]}} from ${JSON.stringify(url.href)};`,{context});
 const modules=new Map();
 async function resolve(specifier,parent){const target=new URL(specifier,parent.identifier);if(modules.has(target.href))return modules.get(target.href);const text=target.href===url.href?old:await readFile(target,'utf8');const module=new SourceTextModule(text,{context,identifier:target.href});modules.set(target.href,module);return module;}
 await assert.rejects(stub.link(resolve),new RegExp(item[2]));
 const count=await link(item);console.log(`PASS: stale ${item[0]}?cut=${item[1]} rejected; fresh graph links (${count} modules)`);
}
