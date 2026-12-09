import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialSolid,spatialCurvedSection} from '../src/geometry3d_solids.mjs';
import {spatialObjectMeasurements} from '../src/geometry3d_measurements.mjs';
import {resolveGeometry3D,spatialRelationCandidates} from '../src/geometry3d_model.mjs';
const near=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),`${a} != ${b}`);
const pts=[[0,0,0],[0,0,4],[3,0,0]], cylinder=spatialSolid('cylinder',pts),cone=spatialSolid('cone',pts);
const cut=(type,s,origin,normal)=>spatialCurvedSection(type,s,{origin,normal});
test('closed cylinder includes both caps; exact surface and volume',()=>{
 near(cylinder.surfaceArea,42*Math.PI);near(cylinder.volume,36*Math.PI);
 near(cone.surfaceArea,24*Math.PI);near(cone.volume,12*Math.PI);
});
test('axis-perpendicular circles, cap coincidence, cone apex and outside',()=>{
 for(const z of [0,1,2,4]){const c=cut('cylinder',cylinder,[0,0,z],[0,0,1]);assert.equal(c.sectionKind,'circle');near(c.area,9*Math.PI);near(c.perimeter,6*Math.PI);assert.equal(c.approximateMeasurements,false);}
 for(const z of [0,1,2]){const c=cut('cone',cone,[0,0,z],[0,0,-1]);const r=3*(1-z/4);near(c.area,Math.PI*r*r);near(c.perimeter,2*Math.PI*r);}
 assert.equal(cut('cone',cone,[0,0,4],[0,0,1]),null);
 assert.equal(cut('cylinder',cylinder,[0,0,5],[0,0,1]),null);
});
test('axis-parallel cylinder rectangles and central cone triangle',()=>{
 for(const x of [0,1,2]){const c=cut('cylinder',cylinder,[x,0,0],[1,0,0]);const width=2*Math.sqrt(9-x*x);assert.equal(c.sectionKind,'rectangle');near(c.area,width*4);near(c.perimeter,2*(width+4));}
 const c=cut('cone',cone,[0,0,0],[1,0,0]);assert.equal(c.sectionKind,'triangle');near(c.area,12);near(c.perimeter,16);
 for(const [type,s] of [['cylinder',cylinder],['cone',cone]])assert.equal(cut(type,s,[3,0,0],[1,0,0]),null);
});
function checkBoundary(type,s,c,origin,n){
 assert.ok(c);assert.equal(c.approximateMeasurements,true);assert.equal(c.sectionKind,'curved');assert.equal(c.vertices.length,256);assert.ok(c.area>0&&c.perimeter>0);
 const dot=(a,b)=>a.reduce((sum,x,i)=>sum+x*b[i],0),sub=(a,b)=>a.map((x,i)=>x-b[i]);
 for(const p of c.vertices){near(dot(sub(p,origin),n)/Math.hypot(...n),0,1e-8);const q=sub(p,s.center),z=dot(q,s.n),rho=Math.hypot(dot(q,s.u),dot(q,s.v)),r=type==='cone'?s.radius*(1-z/s.height):s.radius;assert.ok(z>=-1e-8&&z<=s.height+1e-8);assert.ok(rho<=r+1e-8);assert.ok(Math.min(Math.abs(z),Math.abs(z-s.height),Math.abs(r-rho))<1e-8);}
 assert.deepEqual(spatialObjectMeasurements('crossSection',c).map(([label])=>label),['Approx. perimeter','Approx. area']);
}
test('general oblique cylinder ellipse and cap-clipped sections obey analytic boundary',()=>{
 const origin=[0,0,2],n=[.2,0,1],c=cut('cylinder',cylinder,origin,n);checkBoundary('cylinder',cylinder,c,origin,n);near(c.area,9*Math.PI*Math.sqrt(1.04),.001);
 for(const [o,m] of [[[0,0,.5],[1,0,1]],[[0,0,2],[1,1,.5]],[[0,0,3.8],[-.4,0,1]]])checkBoundary('cylinder',cylinder,cut('cylinder',cylinder,o,m),o,m);
});
test('cone off-axis, oblique, and cap-clipped sections obey analytic boundary',()=>{
 for(const [o,n] of [[[1,0,0],[1,0,0]],[[0,0,2],[.2,0,1]],[[0,0,1],[1,0,1]],[[0,0,1],[1,1,-.4]]])checkBoundary('cone',cone,cut('cone',cone,o,n),o,n);
 const c=cut('cone',cone,[1,0,0],[1,0,0]),Y=Math.sqrt(8);near(c.area,4*(Y-Math.asinh(Y)/3),.001);
});
test('orientation, scale and translation invariance for general cuts',()=>{
 const f=p=>[10+2*p[2],-20+2*p[0],30+2*p[1]],n=[.2,.1,1],o=[0,0,2],N=[n[2],n[0],n[1]];
 for(const type of ['cylinder','cone']){const s=spatialSolid(type,pts),m=spatialSolid(type,pts.map(f));const a=cut(type,s,o,n),b=cut(type,m,f(o),N.map(x=>-x));checkBoundary(type,m,b,f(o),N);near(b.area,a.area*4,.002);near(b.perimeter,a.perimeter*2,.002);}
});
test('model, persistent references, exact labels, oblique updates and invalid-state recovery',()=>{
 for(const type of ['cylinder','cone']){
  const objects=[...pts,[0,0,2],[2,0,2],[0,2,2]].map((xyz,i)=>({id:'p'+i,type:'point',xyz:[...xyz]}));
  objects.push({id:'s',type,refs:['p0','p1','p2']},{id:'plane',type:'plane',refs:['p3','p4','p5']});
  const [section]=spatialRelationCandidates(objects,'crossSection',['s','plane']);assert.ok(section);objects.push(section);
  const get=()=>resolveGeometry3D(objects).get(section.id);assert.equal(get().sectionKind,'circle');assert.deepEqual(spatialObjectMeasurements('crossSection',get()).map(([label])=>label),['Perimeter','Area']);
  objects[4].xyz[2]=2.5;assert.equal(get().approximateMeasurements,true);assert.deepEqual(resolveGeometry3D(JSON.parse(JSON.stringify(objects))).get(section.id),get());
  for(let i=3;i<6;i++)objects[i].xyz[2]+=8;assert.equal(get(),null);
  for(let i=3;i<6;i++)objects[i].xyz[2]-=8;assert.ok(get());
  const [transformed]=spatialRelationCandidates(objects,'dilatedPoint',['s','p0'],2);assert.ok(transformed);objects.push(transformed);assert.equal(spatialRelationCandidates(objects,'crossSection',[transformed.id,'plane']).length,1);
 }
});
