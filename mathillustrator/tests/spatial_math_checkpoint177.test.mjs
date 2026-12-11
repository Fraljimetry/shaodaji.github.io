import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialLineSphereIntersections, spatialPlaneSphereIntersection, spatialSphereIntersection, spatialLineIntersection, spatialPlaneIntersection, spatialLinePlaneIntersection, spatialCircleIntersections} from '../src/geometry3d_relations.mjs';
import {rng} from './verification/kernel_properties.mjs';
const rand=rng(0x177cafe);
const scales=[1e-300,1e-200,1e-100,1e-9,1,1e6,1e8];
const near=(a,b)=>assert.ok(Math.abs(a-b)<=2e-12,`${a} != ${b}`);
const vector=(a,b)=>{assert.ok(a);a.forEach((v,i)=>near(v,b[i]));};
const axis=i=>Array.from({length:3},(_,j)=>i===j?1:0);
const line=(a,d,domain='infinite',length)=>({a,d,domain,length});
const plane=(origin,normal)=>({origin,normal});
for(const k of scales){
 test(`independent spatial relation invariants at scale ${k}`,()=>{
  for(let i=0;i<200;i++){
   const x=i%3,y=(x+1)%3,z=(x+2)%3;
   const coord=(a,b,c)=>{const p=[0,0,0];p[x]=a*k;p[y]=b*k;p[z]=c*k;return p;};
   const norm=p=>p.map(v=>v/k), r=.5+rand()*2, d=r*(.1+.7*rand()), h=Math.sqrt(r*r-d*d);
   const sphere={center:coord(0,0,0),radius:r*k};
   const roots=spatialLineSphereIntersections(line(coord(0,d,0),axis(x)),sphere);
   assert.equal(roots.length,2);vector(norm(roots[0].xyz),norm(coord(-h,d,0)));vector(norm(roots[1].xyz),norm(coord(h,d,0)));
   const section=spatialPlaneSphereIntersection(plane(coord(0,0,d),axis(z)),sphere);
   assert.equal(section.kind,'circle');near(section.radius/k,h);vector(norm(section.center),norm(coord(0,0,d)));
   const other={center:coord(2*d,0,0),radius:r*k};
   const pair=spatialSphereIntersection(sphere,other);assert.equal(pair.kind,'circle');near(pair.radius/k,h);vector(norm(pair.center),norm(coord(d,0,0)));
   const reverse=spatialSphereIntersection(other,sphere);assert.equal(reverse.kind,'circle');near(reverse.radius/k,h);vector(norm(reverse.center),norm(pair.center));
   const circles=spatialCircleIntersections({...sphere,normal:axis(z)},{...other,normal:axis(z)});assert.equal(circles.length,2);
   for(const p of circles){near(p.xyz[x]/k,d);near(Math.abs(p.xyz[y]/k),h);near(p.xyz[z]/k,0);}
   const a=line(coord(0,d,0),axis(x)),b=line(coord(d,0,0),axis(y));
   vector(norm(spatialLineIntersection(a,b)?.xyz),norm(coord(d,d,0)));vector(norm(spatialLineIntersection(b,a)?.xyz),norm(coord(d,d,0)));
   const pa=plane(coord(d,0,0),axis(x)),pb=plane(coord(0,d,0),axis(y));
   const intersection=spatialPlaneIntersection(pa,pb);assert.ok(intersection);vector(norm(intersection.a),norm(coord(d,d,0)));near(Math.abs(intersection.d[z]),1);
   vector(norm(spatialLinePlaneIntersection(a,pa)?.xyz),norm(coord(d,d,0)));
  }
 });
 test(`spatial degeneracy and finite-domain branches at scale ${k}`,()=>{
  const sphere={center:[0,0,0],radius:k};
  assert.equal(spatialSphereIntersection(sphere,sphere).kind,'coincident');
  assert.equal(spatialSphereIntersection(sphere,{center:[0,0,0],radius:k/2}).kind,'empty');
  assert.equal(spatialSphereIntersection(sphere,{center:[3*k,0,0],radius:k}).kind,'empty');
  assert.equal(spatialSphereIntersection(sphere,{center:[2*k,0,0],radius:k}).kind,'point');
  assert.equal(spatialPlaneSphereIntersection(plane([0,0,k],axis(2)),sphere).kind,'point');
  assert.equal(spatialPlaneSphereIntersection(plane([0,0,2*k],axis(2)),sphere).kind,'empty');
  assert.equal(spatialLineSphereIntersections(line([0,k,0],axis(0)),sphere).length,1);
  assert.equal(spatialLineSphereIntersections(line([0,2*k,0],axis(0)),sphere).length,0);
  assert.equal(spatialLineSphereIntersections(line([0,0,0],axis(0),'ray'),sphere).length,1);
  assert.equal(spatialLineSphereIntersections(line([0,0,0],axis(0),'segment',k/2),sphere).length,0);
  const a=line([0,0,0],axis(0));assert.equal(spatialLineIntersection(a,a),null);
  assert.equal(spatialLineIntersection(a,line([0,k,k],axis(1))),null);
  const p=plane([0,0,0],axis(2));assert.equal(spatialPlaneIntersection(p,p),null);
  assert.equal(spatialLinePlaneIntersection(a,p),null);
 });
}
test('spatial relation kernels enforce the existing strict coordinate limit',()=>{
 const p=[1e9,0,0], sphere={center:[0,0,0],radius:1e9};
 assert.deepEqual(spatialLineSphereIntersections(line(p,axis(0)),sphere),[]);
 assert.equal(spatialPlaneSphereIntersection(plane(p,axis(0)),sphere).kind,'empty');
 assert.equal(spatialLineIntersection(line(p,axis(0)),line([0,0,0],axis(1))),null);
 assert.equal(spatialLinePlaneIntersection(line([0,0,0],axis(0)),plane(p,axis(0))),null);
});
