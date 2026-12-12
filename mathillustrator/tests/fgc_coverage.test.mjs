import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TOOLS} from '../src/model.mjs';
import {GEOMETRY3D_TYPES,spatialIntersectionDispatch} from '../src/geometry3d_model.mjs';
const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
const registry=source.match(/const geometryRegistry=\[([\s\S]*?)\n\];/)[1];
const inventory=JSON.parse(readFileSync(new URL('../docs/quality/FGC_COVERAGE.json',import.meta.url),'utf8'));
const ids=dim=>[...registry.matchAll(new RegExp(dim+":\\[([^\\]]+)\\]",'g'))].flatMap(m=>[...m[1].matchAll(/'([^']+)'/g)].map(n=>n[1]));
test('every current planar tool is classified exactly once',()=>{
 assert.deepEqual(Object.keys(inventory.planar).sort(),TOOLS.slice().sort());
});
test('every current spatial persisted type is classified exactly once',()=>{
 assert.deepEqual(Object.keys(inventory.spatial).sort(),GEOMETRY3D_TYPES.slice().sort());
});
for(const dim of ['planar','spatial'])test(`${dim} palette has no unclassified entries`,()=>{
 const map={...inventory[dim],...inventory.extra[dim]};
 for(const id of ids(dim))assert.ok(Object.hasOwn(map,id),id);
 for(const [id,row] of Object.entries(map)){assert.ok(row.expression!==undefined,id);assert.ok(row.target,id);assert.ok(['direct','method','internal','exception','gap','merge'].includes(row.status),id);}
});
test('model-level intersection dispatcher deliberately excludes plot roles',()=>{
 assert.equal(spatialIntersectionDispatch('intersectionPoints','line','surface3d'),null);
 assert.equal(spatialIntersectionDispatch('intersectionCurve','plane','surface3d'),null);
});
for(const dim of ['planar','spatial'])test(`${dim} every mapped construction has a visible target`,()=>{
 const visible=ids(dim),map={...inventory[dim],...inventory.extra[dim]};
 assert.equal(new Set(visible).size,visible.length,'duplicate toolbar entry');
 for(const [id,row] of Object.entries(map))if(!['internal','exception','gap'].includes(row.status))assert.ok(visible.includes(row.target),`${id} -> ${row.target}`);
 for(const m of registry.matchAll(new RegExp(dim+":\\[([^\\]]+)\\]",'g')))assert.notEqual([...m[1].matchAll(/'([^']+)'/g)].length%3,1,'singleton final row');
});
test('spatial controller bridges geometry-only dispatch to mixed plot constructors',()=>{
 assert.match(source,/const spatialPlotIntersectionTool=mode=>\['intersectionPoints','intersectionCurve','linePlotIntersection'/);
 assert.match(source,/spatialPlotSectionCandidates\(objects,parent,plot,values,plots\)/);
});
