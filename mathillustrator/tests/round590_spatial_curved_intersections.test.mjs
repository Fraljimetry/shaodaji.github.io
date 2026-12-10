import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spatialLineSphereIntersections as ls,spatialLineCircleIntersections as lc,spatialPlaneSphereIntersection as ps,spatialSphereIntersection as ss} from '../src/geometry3d_relations.mjs';
const line=(a,d,domain='infinite',length=1)=>({a,d,domain,length});
const sphere=(center,radius=1)=>({center,radius});
const s=sphere([0,0,0]),c={...s,normal:[0,0,1]};
const close=(a,b)=>assert.ok(Math.hypot(...a.map((v,i)=>v-b[i]))<1e-8,`${a} != ${b}`);
test('line sphere secant, tangent, miss, segment and ray domains',()=>{
 const x=line([0,0,0],[1,0,0]);assert.deepEqual(ls(x,s).map(p=>p.xyz),[[-1,0,0],[1,0,0]]);
 assert.deepEqual(ls(line([0,1,0],[1,0,0]),s),[{xyz:[0,1,0]}]);
 assert.deepEqual(ls(line([0,2,0],[1,0,0]),s),[]);
 assert.deepEqual(ls({...x,domain:'ray'},s),[{xyz:[1,0,0]}]);
 assert.deepEqual(ls({...x,domain:'segment',length:.5},s),[]);
});
test('line circle distinguishes coplanar, crossing and parallel offset',()=>{
 assert.equal(lc(line([0,0,0],[1,0,0]),c).length,2);
 assert.deepEqual(lc(line([1,0,2],[0,0,-1]),c),[{xyz:[1,0,0]}]);
 assert.deepEqual(lc(line([0,0,2],[0,0,-1]),c),[]);
 assert.deepEqual(lc(line([0,0,2],[1,0,0]),c),[]);
});
test('plane sphere circle, tangent and empty',()=>{
 const plane=z=>({origin:[0,0,z],normal:[0,0,1]});
 const q=ps(plane(.6),s);assert.equal(q.kind,'circle');close(q.center,[0,0,.6]);assert.ok(Math.abs(q.radius-.8)<1e-10);
 assert.deepEqual(ps(plane(1),s),{kind:'point',xyz:[0,0,1]});assert.equal(ps(plane(2),s).kind,'empty');
});
test('sphere sphere secant, internal/external tangency, containment and coincidence',()=>{
 const q=ss(s,sphere([1,0,0]));assert.equal(q.kind,'circle');close(q.center,[.5,0,0]);assert.ok(Math.abs(q.radius-Math.sqrt(.75))<1e-10);
 assert.deepEqual(ss(s,sphere([2,0,0])),{kind:'point',xyz:[1,0,0]});
 assert.deepEqual(ss(sphere([0,0,0],2),sphere([1,0,0])),{kind:'point',xyz:[2,0,0]});
 assert.equal(ss(s,sphere([0,0,0],.5)).kind,'empty');assert.equal(ss(s,s).kind,'coincident');assert.equal(ss(s,sphere([3,0,0])).kind,'empty');
});
test('curved intersections satisfy both sphere equations across orientations',()=>{
 for(let i=1;i<=100;i++){
  const t=i*.37,n=[Math.cos(t),Math.sin(t),0],b=sphere(n.map(v=>v*1.2),1.3),q=ss(s,b);
  assert.equal(q.kind,'circle');const p=q.center.map((v,k)=>v+(k===2?q.radius:0));
  assert.ok(Math.abs(Math.hypot(...p)-1)<1e-9);assert.ok(Math.abs(Math.hypot(...p.map((v,k)=>v-b.center[k]))-1.3)<1e-9);
 }
});

test('central sphere sections and diameters retain the exact input radius across scales',()=>{
 for(const radius of [Number.MIN_VALUE,1e-200,1e-8,2,3,1e6]){
  const s=sphere([0,0,0],radius);
  assert.equal(ps({origin:[0,0,0],normal:[0,0,1]},s).radius,radius);
  assert.deepEqual(ls(line([0,0,0],[1,0,0]),s).map(p=>p.xyz),[[-radius,0,0],[radius,0,0]]);
 }
});
