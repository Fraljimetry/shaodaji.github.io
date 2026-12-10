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
