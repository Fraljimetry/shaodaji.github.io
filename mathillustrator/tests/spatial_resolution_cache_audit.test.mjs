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
test('unrelated scalar edits preserve spatial cache; namespace and dependencies invalidate',()=>{
 const f=[{id:'a',type:'point',xyzExpr:['t','pi','0']}],cache=createSpatialResolutionCache();
 const first=cache(f,{t:1,u:0});assert.equal(cache(f,{t:1,u:2}),first);
 assert.deepEqual(cache(f,{t:2,u:2}).get('a').xyz,[2,Math.PI,0]);
 assert.deepEqual(cache(f,{t:2,u:2,pi:4}).get('a').xyz,[2,4,0]);
 assert.equal(cache(f,{u:2}).get('a'),null);
 assert.deepEqual(cache(f,{t:3,u:2}).get('a').xyz,[3,Math.PI,0]);
 f[0].xyzExpr[0]='u';assert.deepEqual(cache(f,{t:3,u:2}).get('a').xyz,[2,Math.PI,0]);
});
