import {test} from 'node:test';
import assert from 'node:assert/strict';
import {opaquePointOcclusion} from '../src/geometry3d_depth.mjs';
const points=[[0,0,0],[100,0,1],[0,100,2]];
test('orthographic depth, ties, outside and opacity',()=>{
 const occluded=opaquePointOcclusion([{points,opacity:1}],200,200,false);
 assert.equal(occluded([25,25,.7]),true);
 assert.equal(occluded([25,25,.75]),false);
 assert.equal(occluded([25,25,1]),false);
 assert.equal(occluded([80,80,-10]),false);
 assert.equal(opaquePointOcclusion([{points,opacity:.99}],200,200,false)([25,25,-10]),false);
});
test('perspective depth uses reciprocal eye distance',()=>{
 const occluded=opaquePointOcclusion([{points,opacity:1}],200,200,true);
 const z=3.5-1/(.5/3.5+.25/2.5+.25/1.5);
 assert.equal(occluded([25,25,z-1e-4]),true);
 assert.equal(occluded([25,25,z+1e-4]),false);
});
test('degenerate faces and multiple depth layers',()=>{
 const occluded=opaquePointOcclusion([{points:[points[0],points[0],points[1]],opacity:1},{points,opacity:1},{points:points.map(p=>[p[0],p[1],p[2]+1]),opacity:1}],200,200,false);
 assert.equal(occluded([25,25,1]),true);
 assert.equal(occluded([25,25,2]),false);
});
test('partial segments clip both sides of an opaque triangle',()=>{
 const o=opaquePointOcclusion([{points:[[20,0,1],[80,0,1],[50,60,1]],opacity:1}],200,200,false);
 const parts=o.visibleSegments([0,20,0],[100,20,0]);
 assert.equal(parts.length,2);
 assert.ok(Math.abs(parts[0][1][0]-30)<1e-5);
 assert.ok(Math.abs(parts[1][0][0]-70)<1e-5);
 assert.deepEqual(o.visibleSegments([40,20,0],[60,20,0]),[]);
 assert.equal(o.visibleSegments([40,20,2],[60,20,2]).length,1);
});
test('depth crossing and reversed perspective segments',()=>{
 for(const perspective of [false,true]){
  const o=opaquePointOcclusion([{points:[[0,0,1],[100,0,1],[0,100,1]],opacity:1}],200,200,perspective);
  const a=[10,10,0],b=[50,10,2],parts=o.visibleSegments(a,b),reverse=o.visibleSegments(b,a);
  assert.equal(parts.length,1);assert.equal(reverse.length,1);
  assert.ok(Math.abs(parts[0][0][2]-1)<1e-5);
  assert.ok(Math.abs(parts[0][0][0]-reverse[0][1][0])<1e-8);
  assert.ok(!o(parts[0][1]));
 }
});
test('overlapping occluders merge and coplanar segments survive',()=>{
 const faces=[0,20].map(x=>({points:[[x,0,1],[x+80,0,1],[x,80,1]],opacity:1}));
 const o=opaquePointOcclusion(faces,200,200,false);
 assert.deepEqual(o.visibleSegments([25,10,0],[65,10,0]),[]);
 assert.equal(o.visibleSegments([25,10,1],[65,10,1]).length,1);
});
