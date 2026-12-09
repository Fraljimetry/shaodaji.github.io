import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
const glyph=vm.runInNewContext(source.slice(source.indexOf('const glyph={'),source.indexOf('const spatialGlyphAliases='))+'\nJSON.parse(JSON.stringify(glyph));');
for(const [name,radii] of [['angle',[6]],['fixedAngle',[6,10]]]){
 test(`${name} uses shared rays, concentric arcs and uniform markers`,()=>{
  const paths=[...glyph[name].matchAll(/<path d="([^"]+)"\/>/g)].map(m=>m[1]);
  assert.equal(paths.length,1+radii.length);
  assert.equal(paths[0],'M3.5 5L8.5 19H21');
  for(const [i,radius] of radii.entries()){
  const arc=paths[i+1].match(/^M([\d.]+) ([\d.]+)A([\d.]+) ([\d.]+) 0 0 1 ([\d.]+) 19$/);
  assert.ok(arc);
  assert.equal(+arc[3],radius); assert.equal(+arc[4],radius);
  assert.equal(+arc[5],8.5+radius);
  assert.ok(Math.abs(+arc[1]-(8.5-5*radius/Math.hypot(5,14)))<1e-8);
  assert.ok(Math.abs(+arc[2]-(19-14*radius/Math.hypot(5,14)))<1e-8);
  }
  const circles=[...glyph[name].matchAll(/<circle cx="([^"]+)" cy="([^"]+)" r="2.8" fill="currentColor" stroke="none"\/>/g)];
  assert.deepEqual(circles.map(m=>[+m[1],+m[2]]),[[3.5,5],[8.5,19],[21,19]]);
 });
}
