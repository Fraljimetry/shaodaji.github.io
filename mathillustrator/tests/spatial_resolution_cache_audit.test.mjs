import test from 'node:test';
import assert from 'node:assert/strict';
import {createSpatialResolutionCache,resolveGeometry3D} from '../src/geometry3d_model.mjs';
const fixture=()=>[{id:'a',type:'point',xyz:[0,0,0]},{id:'b',type:'point',xyz:[2,0,0]},{id:'m',type:'midpoint',refs:['a','b']}];
test('committed cache preserves identity, invalidates in-place coordinates and restored snapshots',()=>{
 const f=fixture(),cache=createSpatialResolutionCache(),first=cache(f);
 assert.equal(cache(f),first);assert.equal(cache(JSON.parse(JSON.stringify(f))),first);
 f[1].xyz[0]=4;const second=cache(f);assert.notEqual(second,first);assert.deepEqual(second,resolveGeometry3D(f));assert.deepEqual(second.get('m').xyz,[2,0,0]);
 assert.deepEqual(cache(fixture()),first);
});
test('invalid dependencies never replace last valid snapshot',()=>{
 const f=fixture(),cache=createSpatialResolutionCache(),first=cache(f);
 assert.throws(()=>cache(f.slice(1)),/Missing/);assert.equal(cache(f),first);
 f[2].refs.reverse();assert.deepEqual(cache(f),resolveGeometry3D(f));
});
