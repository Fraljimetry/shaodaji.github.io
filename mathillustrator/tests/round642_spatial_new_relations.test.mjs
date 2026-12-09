import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialAngleBisector,spatialRelatedPlane,spatialBisectorPlane,spatialCircleIntersections} from '../src/geometry3d_relations.mjs';
import {spatialCircumsphere} from '../src/geometry3d_constructions.mjs';
const near=(a,b)=>assert.ok(Math.hypot(...a.map((x,i)=>x-b[i]))<1e-8,`${a} != ${b}`);
const circle=(center,normal=[0,0,1],radius=1)=>({center,normal,radius});
test('angle bisector and degeneracies',()=>{
 near(spatialAngleBisector([2,0,0],[0,0,0],[0,3,0]).d,[Math.SQRT1_2,Math.SQRT1_2,0]);
 assert.equal(spatialAngleBisector([1,0,0],[0,0,0],[-1,0,0]),null);
 assert.equal(spatialAngleBisector([0,0,0],[0,0,0],[1,0,0]),null);
});
test('related planes and invalid tangent',()=>{
 near(spatialRelatedPlane([1,2,3],{origin:[0,0,0],normal:[0,0,1]},'parallelPlane').normal,[0,0,1]);
 near(spatialRelatedPlane([1,2,3],{a:[0,0,0],d:[0,1,0]},'perpendicularPlane').normal,[0,1,0]);
 near(spatialRelatedPlane([0,0,2],{center:[0,0,0],radius:2},'tangentPlane').normal,[0,0,1]);
 assert.equal(spatialRelatedPlane([0,0,1],{center:[0,0,0],radius:2},'tangentPlane'),null);
 near(spatialBisectorPlane([0,0,0],[2,0,0]).origin,[1,0,0]);
 assert.equal(spatialBisectorPlane([0,0,0],[0,0,0]),null);
});
test('circumsphere in translated frame and coplanarity',()=>{
 const a=[100000,200000,-300000],points=[a,...[0,1,2].map(i=>a.map((x,j)=>x+(i===j?2:0)))];
 const s=spatialCircumsphere(points);near(s.center,a.map(x=>x+1));assert.ok(Math.abs(s.radius-Math.sqrt(3))<1e-9);
 assert.equal(spatialCircumsphere([[0,0,0],[1,0,0],[0,1,0],[1,1,0]]),null);
});
test('circle intersections in coplanar and transverse configurations',()=>{
 const a=circle([0,0,0]);
 const p=spatialCircleIntersections(a,circle([1,0,0]));assert.equal(p.length,2);for(const q of p)assert.ok(Math.abs(q.xyz[0]-.5)<1e-9);
 assert.equal(spatialCircleIntersections(a,circle([2,0,0])).length,1);
 assert.equal(spatialCircleIntersections(a,a).length,0);
 assert.equal(spatialCircleIntersections(a,circle([0,0,1])).length,0);
 const q=spatialCircleIntersections(a,circle([0,0,0],[0,1,0]));assert.equal(q.length,2);for(const p of q)assert.ok(Math.abs(Math.abs(p.xyz[0])-1)<1e-9);
});
