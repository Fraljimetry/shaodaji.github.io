import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialLineIntersection,spatialPlaneIntersection,spatialSphereIntersection,spatialPlaneSphereIntersection} from '../src/geometry3d_relations.mjs';
for(const k of [1e-80,1e-160,1e-200,1e-300]){
 test(`near-parallel unique line intersection ${k}`,()=>{
  const a={a:[0,0,0],d:[1,0,0],domain:'infinite'},b={a:[0,k,0],d:[1,-k,0],domain:'infinite'};
  assert.deepEqual(spatialLineIntersection(a,b)?.xyz,[1,0,0]);
 });
 test(`near-parallel unique plane intersection ${k}`,()=>{
  const a={origin:[0,0,0],normal:[0,1,0]},b={origin:[1,0,0],normal:[k,1,0]};
  const line=spatialPlaneIntersection(a,b); assert.ok(line); assert.deepEqual(line.a,[1,0,0]);assert.equal(Math.abs(line.d[2]),1);
 });
}
test('equal enormous sphere radii do not turn radical offset into NaN',()=>{
 const r=1e308;const q=spatialSphereIntersection({center:[0,0,0],radius:r},{center:[2,0,0],radius:r});assert.equal(q.kind,'circle');assert.deepEqual(q.center,[1,0,0]);assert.ok(Math.abs(q.radius/r-1)<1e-14);
});
test('huge sphere plane section at bounded offset stays finite',()=>{
 const q=spatialPlaneSphereIntersection({origin:[0,0,2],normal:[0,0,1]},{center:[0,0,0],radius:1e308});assert.equal(q.kind,'circle');assert.ok(Number.isFinite(q.radius));
});
test('microscopic skew lines do not become intersecting through coplanarity underflow',()=>{
 const a={a:[0,0,0],d:[1,0,0],domain:'infinite'},b={a:[0,1e-200,1e-200],d:[1,-1e-200,0],domain:'infinite'};
 assert.equal(spatialLineIntersection(a,b),null);
});
