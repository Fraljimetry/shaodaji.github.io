import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
const start=source.indexOf('const glyph={'),end=source.indexOf('const spatialGlyphAliases=',start);
// Evaluate only the production glyph declarations and their normalization.
const declarations=source.slice(start,end);
const glyph=vm.runInNewContext(declarations+'\nJSON.parse(JSON.stringify(glyph));');
for(const [name,path,vertices] of [
 ['rectangle','M4 6H20V18H4Z',[[4,6],[20,6],[20,18],[4,18]]],
 ['parallelogram','M3 18L16 18L21 6L8 6Z',[[3,18],[16,18],[21,6],[8,6]]]
])test(`${name}: approved outline and four uniform vertex markers`,()=>{
 assert.equal(glyph[name].match(/<path d="([^"]+)"\/>/)[1],path);
 const circles=[...glyph[name].matchAll(/<circle\b[^>]*\/>/g)].map(m=>Object.fromEntries([...m[0].matchAll(/([\w-]+)="([^"]+)"/g)].map(a=>[a[1],a[2]])));
 assert.equal(circles.length,4);
 assert.deepEqual(circles.map(c=>[+c.cx,+c.cy]),vertices);
 for(const c of circles){assert.equal(c.r,'2.8');assert.equal(c.fill,'currentColor');assert.equal(c.stroke,'none');}
});
