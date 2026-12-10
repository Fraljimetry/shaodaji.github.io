import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialLineIntersection,spatialAngleBisector} from '../src/geometry3d_relations.mjs';
const line=(a,d)=>({a,d,domain:'infinite'});
test('near-parallel skew lines cannot acquire an intersection from large parameters',()=>{
 for(const k of [1e-6,1,1e6]){
  const a=line([0,0,0],[1,0,0]);
  const b=line([0,k,1e-10*k],[1,-.01,0].map(x=>x/Math.hypot(1,.01)));
  assert.equal(spatialLineIntersection(a,b),null);
  const p=spatialLineIntersection(a,{...b,a:[0,k,0]});assert.ok(p);
  assert.ok(Math.abs(p.xyz[0]-100*k)<1e-12*100*k);
 }
 // Intersection parameters amplify the old distance tolerance by eight orders.
 const a=line([0,0,0],[1,0,0]),b=line([0,1,1e-8],[1,-1e-8,0]);
 assert.equal(spatialLineIntersection(a,b),null);
 assert.ok(spatialLineIntersection(a,{...b,a:[0,1,0]}));
});
test('near-straight angles retain a bisector while exact opposition is undefined',()=>{
 for(const k of [1e-12,1,1e8])for(const h of [1e-8,1e-12,1e-16]){
  const a=[k,0,0],b=[0,0,0],c=[-k,k*h,0];
  const r=spatialAngleBisector(a,b,c);assert.ok(r);
  assert.ok(Math.abs(r.d[0]-h/2)<=h*1e-8);
  assert.ok(Math.abs(r.d[1]-1)<1e-14);
  assert.deepEqual(spatialAngleBisector(c,b,a).d,r.d);
  assert.equal(spatialAngleBisector(a,b,[-k,0,0]),null);
 }
});
