import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
const glyph=vm.runInNewContext(source.slice(source.indexOf('const glyph={'),source.indexOf('const spatialGlyphAliases='))+'\nJSON.parse(JSON.stringify(glyph));');
test('closed spline uses approved rounded triangle and three uniform markers',()=>{
 assert.equal(glyph.closedSpline.match(/<path d="([^"]+)"\/>/)[1],'M12 4 C16 4 21 14 20 18 C19 22 5 22 4 18 C3 14 8 4 12 4 Z');
 const circles=[...glyph.closedSpline.matchAll(/<circle\b[^>]*\/>/g)].map(m=>Object.fromEntries([...m[0].matchAll(/([\w-]+)="([^"]+)"/g)].map(a=>[a[1],a[2]])));
 assert.deepEqual(circles.map(c=>[+c.cx,+c.cy]),[[12,4],[20,18],[4,18]]);
 for(const c of circles){assert.equal(c.r,'2.8');assert.equal(c.fill,'currentColor');assert.equal(c.stroke,'none');}
});
