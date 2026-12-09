import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
const glyph=vm.runInNewContext(source.slice(source.indexOf('const glyph={'),source.indexOf('const spatialGlyphAliases='))+'\nJSON.parse(JSON.stringify(glyph));');
test('polyline uses approved regular zigzag and four uniform markers',()=>{
 assert.equal(glyph.polyline.match(/<path d="([^"]+)"\/>/)[1],'M3 18L9 6L15 18L21 6');
 const circles=[...glyph.polyline.matchAll(/<circle\b[^>]*\/>/g)].map(m=>Object.fromEntries([...m[0].matchAll(/([\w-]+)="([^"]+)"/g)].map(a=>[a[1],a[2]])));
 assert.deepEqual(circles.map(c=>[+c.cx,+c.cy]),[[3,18],[9,6],[15,18],[21,6]]);
 for(const c of circles){assert.equal(c.r,'2.8');assert.equal(c.fill,'currentColor');assert.equal(c.stroke,'none');}
});
