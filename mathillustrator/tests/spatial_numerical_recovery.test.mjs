import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveSpatialConstruction,spatialCircumsphere} from '../src/geometry3d_constructions.mjs';
import {spatialSolid,spatialPolyhedralSection,spatialCurvedSection} from '../src/geometry3d_solids.mjs';
const e=1e-12,A=[0,0,0],B=[1,0,0],C=[0,1,0],D=[0,0,e];
const close=(a,b)=>assert.ok(Math.abs(a-b)<=Math.abs(b)*1e-6,`${a} != ${b}`);
test('slender geometry retains positive measures',()=>{close(resolveSpatialConstruction('triangle',[A,B,[1,e,0]]).area,e/2);for(const [t,v] of [['tetrahedron',e/6],['prism',e/2],['cuboid',e]])close(spatialSolid(t,[A,B,C,D]).volume,v);assert.equal(spatialSolid('tetrahedron',[A,B,C,[1,1,0]]),null);});
test('circumsphere thin defining tetrahedron',()=>{const s=spatialCircumsphere([A,B,C,D]);assert.ok(s);close(s.center[2],e/2);assert.equal(spatialCircumsphere([A,B,C,[1,1,0]]),null);});
test('polyhedral sections near support retain exact boundaries',()=>{const s=spatialSolid('tetrahedron',[A,B,C,[0,0,1]]);assert.equal(spatialPolyhedralSection(s,{origin:[0,0,-e],normal:[0,0,1]}),null);const q=spatialPolyhedralSection(s,{origin:[0,0,1-e],normal:[0,0,1]});assert.ok(q);close(q.area,(1-(1-e))**2/2);});
test('curved sections distinguish narrow interior and exterior',()=>{const c=spatialSolid('cylinder',[A,[0,0,1],B]),s=spatialSolid('cone',[A,[0,0,1],B]);assert.equal(spatialCurvedSection('cylinder',c,{origin:[0,0,-e],normal:[0,0,1]}),null);assert.ok(spatialCurvedSection('cylinder',c,{origin:[1-e,0,0],normal:[1,0,0]}));close(spatialCurvedSection('cone',s,{origin:[0,0,1-e],normal:[0,0,1]}).area,Math.PI*(1-(1-e))**2);});
test('slender polygon and pyramid; reject nonplanarity',()=>{
 const p=[A,B,[1,e,0],[0,e,0]];close(resolveSpatialConstruction('polygon',p).area,e);
 assert.equal(resolveSpatialConstruction('polygon',[A,B,[1,1,e],C]),null);
 close(spatialSolid('pyramid',[A,B,[1,1,0],C,[.5,.5,e]]).volume,e/3);
 assert.equal(spatialSolid('pyramid',[A,B,[1,1,e],C,[.5,.5,1]]),null);
});
test('rotated and translated well-conditioned constructions',()=>{
 for(let i=0;i<30;i++){
  const a=i*.31,b=i*.17,c=Math.cos(a),s=Math.sin(a),u=Math.cos(b),v=Math.sin(b),k=10**(i%7-3);
  const f=([x,y,z])=>[k*(c*x-s*y)+2,k*(u*(s*x+c*y)-v*z)-1,k*(v*(s*x+c*y)+u*z)+3];
  const square=[A,B,[1,1,0],C].map(f),sphere=[A,B,C,[0,0,1]].map(f);
  close(resolveSpatialConstruction('polygon',square).area,k*k);
  const q=spatialCircumsphere(sphere);assert.ok(q);for(const p of sphere)close(Math.hypot(...p.map((x,j)=>x-q.center[j])),q.radius);
 }
});
test('positive-volume slender convex pyramid base is not a degenerate face',()=>{
 const s=spatialSolid('pyramid',[A,B,[1,e,0],[0,e,0],[.5,e/2,1]]);assert.ok(s);close(s.volume,e/3);
 assert.equal(spatialSolid('pyramid',[A,B,[.5,0,0],C,[.5,.5,1]]),null);
});
test('very narrow oblique section remains approximate and geometrically on its plane',()=>{
 const c=spatialSolid('cylinder',[A,[0,0,1],B]);
 assert.equal(spatialCurvedSection('cylinder',c,{origin:[1,0,1],normal:[1,0,1]}),null);
 const q=spatialCurvedSection('cylinder',c,{origin:[1-e,0,1],normal:[1,0,1]});assert.ok(q&&q.area>0&&q.approximateMeasurements);
 for(const p of q.vertices)assert.ok(Math.abs(p[0]+p[2]-(2-e))<1e-12);
});
test('thin circumspheres satisfy defining incidence and rotated slender solids remain valid',()=>{
 for(const h of [1e-4,1e-6,1e-8,1e-10,1e-12]){
  const points=[[1,0,0],[0,1,0],[-1,0,0],[0,-Math.sqrt(1-h*h),h]],q=spatialCircumsphere(points);assert.ok(q);
  for(const p of points)assert.ok(Math.abs(Math.hypot(...p.map((x,i)=>x-q.center[i]))-q.radius)<=1e-12*q.radius);
 }
 for(let i=1;i<=24;i++){
  const c=Math.cos(i*.31),s=Math.sin(i*.31),u=Math.cos(i*.17),v=Math.sin(i*.17),h=1e-8;
  const f=([x,y,z])=>[c*x-s*y,u*(s*x+c*y)-v*z,v*(s*x+c*y)+u*z];
  const q=spatialSolid('tetrahedron',[A,B,C,[0,0,h]].map(f));assert.ok(q);
  assert.ok(Math.abs(q.volume-h/6)<1e-6*h/6);
 }
});
