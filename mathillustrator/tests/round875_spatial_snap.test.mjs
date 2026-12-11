import test from 'node:test';
import assert from 'node:assert/strict';
import {nearestSpatialSnap,spatialSnapExclusions} from '../src/spatial_interaction.mjs';
const plane={normal:[0,0,1],origin:[0,0,2]},camera={project:p=>p.map((v,i)=>i===2?v:v*10)};
test('nearest visible coplanar anchor only',()=>{
 assert.deepEqual(nearestSpatialSnap([0,0,2],plane,camera,[[0,0,3],[.5,0,2],[.2,0,2]],p=>p[0]===2),[.5,0,2]);
 assert.equal(nearestSpatialSnap([0,0,2],plane,camera,[[2,0,2]]),null);
});
test('moving objects and downstream dependents excluded',()=>{
 assert.deepEqual([...spatialSnapExclusions([{id:'a'},{id:'b',refs:['a']},{id:'c',refs:['b']},{id:'d'}],['a'])],['a','b','c']);
});
import {spatialEdgeSnap,spatialRoundSnap} from '../src/spatial_interaction.mjs';
test('edge snapping respects plane and segment domain',()=>{
 assert.deepEqual(spatialEdgeSnap([1,1,2],plane,[0,0,2],[2,0,2]),[[1,0,2]]);
 assert.deepEqual(spatialEdgeSnap([1,1,2],plane,[0,0,1],[2,0,3]),[[1,0,2]]);
 assert.deepEqual(spatialEdgeSnap([1,1,2],plane,[0,0,3],[2,0,4]),[]);
});
test('round geometry uses exact sections, not sampled chords',()=>{
 assert.deepEqual(spatialRoundSnap([3,0,2],plane,{center:[0,0,0],radius:2}),[[0,0,2]]);
 assert.deepEqual(spatialRoundSnap([3,0,2],plane,{center:[0,0,2],radius:2,normal:[0,0,1]}),[[2,0,2]]);
 assert.deepEqual(spatialRoundSnap([0,0,2],plane,{center:[0,0,2],radius:2,normal:[1,0,0]}),[[0,2,2],[0,-2,2]]);
 assert.deepEqual(spatialRoundSnap([0,0,2],plane,{center:[0,0,5],radius:2}),[]);
});

test('microscopic coplanar edges and round sections retain scale and exact plane membership',()=>{
 const p={normal:[0,0,1],origin:[0,0,0]};
 for(const s of [1e-200,1e-160,1e-20,1,1e6]){
  const edge=spatialEdgeSnap([s,s,0],p,[0,0,0],[2*s,0,0]);assert.deepEqual(edge,[[s,0,0]]);
  assert.deepEqual(spatialEdgeSnap([s,s,0],p,[0,0,s],[2*s,0,2*s]),[]);
  assert.deepEqual(spatialEdgeSnap([0,0,0],p,[0,0,-s],[2*s,0,s]),[[s,0,0]]);
  const section=spatialRoundSnap([2*s,0,0],p,{center:[0,0,0],radius:s});assert.deepEqual(section,[[s,0,0]]);
  const circle=spatialRoundSnap([0,0,0],p,{center:[0,0,0],radius:s,normal:[1,0,0]});assert.deepEqual(circle,[[0,s,0],[0,-s,0]]);
  assert.deepEqual(spatialRoundSnap([0,0,0],p,{center:[0,0,s],radius:s,normal:[0,0,1]}),[]);
  assert.equal(nearestSpatialSnap([0,0,0],p,camera,[[0,0,s]]),null);
 }
});
test('snapping ignores invalid inputs and nonfinite camera projections',()=>{
 const p={normal:[0,0,1],origin:[0,0,0]};
 assert.equal(nearestSpatialSnap([0,0,0],p,{project:()=>[Infinity,0]},[[0,0,0]]),null);
 assert.equal(nearestSpatialSnap([0,0,0],{normal:[1,1,0],origin:[0,0,0]},camera,[[0,0,0]]),null);
 assert.deepEqual(spatialEdgeSnap([0,0,0],null,[0,0,0],[1,0,0]),[]);
 assert.deepEqual(spatialRoundSnap([NaN,0,0],p,{center:[0,0,0],radius:1}),[]);
});

test('near-parallel circle intersects the active plane at two exact points rather than its entire rim',()=>{
 const p={normal:[0,0,1],origin:[0,0,0]};
 for(const tilt of [1e-14,1e-100,1e-200]){
  const hits=spatialRoundSnap([1,0,0],p,{center:[0,0,0],radius:1,normal:[tilt,0,1]});
  assert.deepEqual(hits,[[0,1,0],[0,-1,0]]);
  const shifted=spatialRoundSnap([1,0,0],p,{center:[0,0,tilt/2],radius:1,normal:[tilt,0,1]});
  assert.equal(shifted.length,2);
  for(const q of shifted){assert.equal(q[0],.5);assert.ok(Math.abs(Math.abs(q[1])-Math.sqrt(.75))<1e-15);}
  assert.deepEqual(spatialRoundSnap([1,0,0],p,{center:[0,0,2*tilt],radius:1,normal:[tilt,0,1]}),[]);
 }
});
