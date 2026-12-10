import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialLineSphereIntersections,spatialPlaneSphereIntersection,spatialSphereIntersection,spatialCircleIntersections} from '../src/geometry3d_relations.mjs';
import {spatialSolid} from '../src/geometry3d_solids.mjs';
import {makeCamera} from '../src/plot3d.mjs';
const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-12,`${actual} != ${expected}`);
for(const k of [1e-200,1e-160,1e-8,1,1e6]){
 test(`sphere and circle intersections retain scale invariance at ${k}`,()=>{
  const s={center:[0,0,0],radius:k}, t={center:[k,0,0],radius:k};
  const roots=spatialLineSphereIntersections({a:[0,0,0],d:[1,0,0],domain:'infinite'},s);
  assert.equal(roots.length,2);near(roots[0].xyz[0]/k,-1);near(roots[1].xyz[0]/k,1);
  const p=spatialPlaneSphereIntersection({origin:[0,0,k/2],normal:[0,0,1]},s);
  assert.equal(p.kind,'circle');near(p.radius/k,Math.sqrt(3)/2);
  const q=spatialSphereIntersection(s,t);assert.equal(q.kind,'circle');near(q.center[0]/k,.5);near(q.radius/k,Math.sqrt(3)/2);
  const c=spatialCircleIntersections({...s,normal:[0,0,1]},{...t,normal:[0,0,1]});assert.equal(c.length,2);for(const v of c){near(v.xyz[0]/k,.5);near(Math.abs(v.xyz[1]/k),Math.sqrt(3)/2);}
 });
 test(`curved solids reject nonperpendicular rims at ${k}`,()=>{
  for(const type of ['cone','cylinder']){
   assert.equal(spatialSolid(type,[[0,0,0],[0,0,k],[k,0,k]]),null);
   const s=spatialSolid(type,[[0,0,0],[0,0,k],[k,0,0]]);assert.ok(s);near(s.radius/k,1);near(s.height/k,1);assert.ok(s.vertices.flat().every(Number.isFinite));
  }
 });
}
test('near-plane polygon boundary vertices appear only once, including reversed winding',()=>{
 const bounds={xMin:-1,xMax:1,yMin:-1,yMax:1,zMin:-1,zMax:1};
 const cam=makeCamera(bounds,{yaw:0,pitch:0,projection:'perspective',zoom:1},800,600);
 const p=[[-1,3,0],[0,2,1],[1,4,0]];
 for(const vertices of [p,[...p].reverse()]){
  const result=cam.projectPrimitive(vertices);assert.equal(result.length,3);assert.equal(new Set(result.map(v=>JSON.stringify(v))).size,3);assert.ok(result.every(v=>v.every(Number.isFinite)&&v[2]<=3));
 }
 assert.deepEqual(cam.projectPrimitive([[0,4,0],[1,4,0],[0,4,1]]),[]);
});
