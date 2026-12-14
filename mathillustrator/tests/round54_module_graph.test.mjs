import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve,dirname} from 'node:path';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const html=readFileSync(resolve(root,'index.html'),'utf8');
const entry=html.match(/src="\.\/src\/app\.mjs\?(cut=round\d+)"/);
test('application entry and stylesheet share a release version',()=>{
 assert.ok(entry,'Missing versioned application entry');
 assert.ok(html.includes(`href="./style.css?${entry[1]}"`));
 assert.match(html,/mathillustrator-startup-error/);
});
test('every internal module edge uses the application release version',()=>{
 assert.ok(entry);
 const src=resolve(root,'src');
 let imports=0;
 const targets=new Set();
 for(const name of readdirSync(src).filter(n=>n.endsWith('.mjs'))){
  const content=readFileSync(resolve(src,name),'utf8');
  for(const m of content.matchAll(/\b(?:from\s*|import\s*(?:\(\s*)?)['"](\.[^'"?]+\.mjs)(?:\?([^'"\s]+))?['"]/g)){
   assert.equal(m[2],entry[1],`${name}: ${m[1]} has inconsistent or missing version`);
   assert.ok(existsSync(resolve(src,m[1])),`${name} imports missing ${m[1]}`);
   targets.add(m[1]);imports++;
  }
 }
 assert.ok(imports>=30&&targets.size>=30);
 console.log(`Verified ${imports} edges, ${targets.size} target modules`);
});
