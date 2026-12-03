import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
const glyph=vm.runInNewContext(source.slice(source.indexOf('const glyph={'),source.indexOf('const toolGroups='))+'\nJSON.parse(JSON.stringify(glyph));');
test('fixed angle uses approved obtuse rays, one concentric arc and uniform markers',()=>{
 const paths=[...glyph.fixedAngle.matchAll(/<path d="([^"]+)"\/>/g)].map(m=>m[1]);
 assert.equal(paths.length,2);
 assert.equal(paths[0],'M3 5L9 20L22 20');
 const arc=paths[1].match(/^M([\d.]+) ([\d.]+)A9 9 0 0 1 18 20$/);assert.ok(arc);
 assert.ok(Math.abs(+arc[1]-(9-54/Math.sqrt(261)))<1e-8);
 assert.ok(Math.abs(+arc[2]-(20-135/Math.sqrt(261)))<1e-8);
 const circles=[...glyph.fixedAngle.matchAll(/<circle cx="([^"]+)" cy="([^"]+)" r="2.8" fill="currentColor" stroke="none"\/>/g)];
 assert.deepEqual(circles.map(m=>[+m[1],+m[2]]),[[3,5],[9,20],[22,20]]);
});
