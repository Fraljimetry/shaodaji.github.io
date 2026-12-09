import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit3DAlgebra as add,applySpatialConstructionExpression as edit,spatialConstructionExpression as expr} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D,spatialRelationCandidates} from '../src/geometry3d_model.mjs';
import {scalarValues} from '../src/algebra.mjs';
import {argumentContext,completionCandidates} from '../src/input_assist.mjs';
const seed=()=>{const d=newDoc();d.settings.plot3dEnabled=true;for(const s of ['O=(0,0,0)','A=(1,0,0)','B=(0,1,0)','C=(0,0,1)','D=(-1,0,0)','E=(0,-1,0)','F=(0,0,-1)','L=Line(D,A)','K=Line(F,C)','P=Plane(O,A,B)','Q=Plane(O,A,C)','S=Sphere(O,A)','T=Sphere(A,O)','U=Circle(A,B,D)','W=Circle(A,C,D)'])add(d,s);return d;};
const resolve=d=>resolveGeometry3D(d.scene3d.geometry,scalarValues(d));
test('typed constructors use all existing relation roles and canonical heterogeneous order',()=>{const d=seed();for(const [s,type] of [['Intersect(L,K)','lineIntersection'],['Intersect(P,K)','linePlaneIntersection'],['Intersect(P,Q)','planeIntersection'],['Intersect(S,L,branch=0)','lineSphereIntersection'],['Intersect(U,L,branch=1)','lineCircleIntersection'],['Intersect(S,P)','planeSphereCircle'],['Intersect(S,T)','sphereSphereCircle'],['Intersect(U,W,branch=0)','circleCircleIntersection'],['Foot(C,P)','perpendicularFoot'],['Foot(C,L)','perpendicularFoot'],['Parallel(C,L)','parallelThrough'],['Parallel(C,P)','parallelPlane'],['Normal(A,P)','normalPlane'],['TangentPlane(A,S)','tangentPlane'],['Circumsphere(O,A,B,C)','circumsphere']]){const o=add(d,s);assert.equal(o.type,type,s);assert.ok(resolve(d).get(o.id),s);const definition=expr(d,o);const old=structuredClone(o);edit(d,o.id,definition);assert.deepEqual(o,old,s);}
 assert.doesNotThrow(()=>validateDoc(JSON.parse(JSON.stringify(d))));});
test('stable branches recover through tangency and disjoint states including downstream geometry',()=>{const d=seed(),t=add(d,'t=Slider(0,2,0.1,0)'),a=add(d,'G=(-2,t,0)'),b=add(d,'H=(2,t,0)'),l=add(d,'J=Line(G,H)'),lo=add(d,'X=Intersect(J,S,branch=0)'),hi=add(d,'Y=Intersect(J,S,branch=1)'),m=add(d,'M=Midpoint(X,Y)');const before=JSON.stringify(d.scene3d.geometry);let r=resolve(d);assert.deepEqual(r.get(lo.id).xyz,[-1,0,0]);assert.deepEqual(r.get(hi.id).xyz,[1,0,0]);t.value=1;r=resolve(d);assert.deepEqual(r.get(lo.id),r.get(hi.id));assert.ok(r.get(m.id));t.value=2;r=resolve(d);assert.equal(r.get(lo.id),null);assert.equal(r.get(m.id),null);t.value=0;assert.ok(resolve(d).get(m.id));assert.equal(JSON.stringify(d.scene3d.geometry),before);assert.deepEqual(spatialRelationCandidates(d.scene3d.geometry,'lineSphereIntersection',[l.id,d.scene3d.geometry.find(o=>o.name==='S').id],undefined,scalarValues(d)).map(o=>o.branch),[0,1]);});
test('skew and finite-domain intersections and coincident definitions retain mathematical semantics',()=>{const d=seed();add(d,'G=(0,1,1)');add(d,'H=(0,2,1)');add(d,'J=Line(G,H)');const skew=add(d,'Intersect(L,J)');const coincident=add(d,'Intersect(L,L)');add(d,'R=Ray(A,D)');const hit=add(d,'Intersect(R,S,branch=0)');const section=add(d,'Intersect(P,P)');add(d,'Z=(2,0,0)');add(d,'J2=Ray(A,Z)');const outside=add(d,'Intersect(J2,S,branch=0)');const r=resolve(d);assert.equal(r.get(skew.id),null);assert.equal(r.get(coincident.id),null);assert.equal(r.get(section.id),null);assert.equal(r.get(outside.id),null);assert.deepEqual(r.get(hit.id).xyz,[1,0,0]);});
test('role, option and type-changing edit errors are atomic; branch edit retains identity',()=>{const d=seed(),x=add(d,'X=Intersect(L,S,branch=0)'),before=JSON.stringify(d);for(const s of ['Intersect(L,S)','Intersect(L,S,branch=-1)','Intersect(L,S,branch=2)','Intersect(L,S,branch="0")','Intersect(L,S,branch=0,foo=1)','Intersect(P,Q,branch=0)','Intersect(O,S)','Normal(P,O)','Parallel(P,L)','Foot(O,S)','Circumsphere(O,A,B)','Intersect(L,S,branch=0,branch=1)']){assert.throws(()=>add(d,s),undefined,s);assert.equal(JSON.stringify(d),before);}assert.throws(()=>edit(d,x.id,'Intersect(P,Q)'));assert.equal(JSON.stringify(d),before);assert.equal(edit(d,x.id,'Intersect(S,L,branch=1)'),x);assert.equal(x.branch,1);assert.equal(expr(d,x),'Intersect(L, S, branch=1)');});
test('spatial suggestions reflect supported overloads without changing 2D signatures',()=>{const opts={dimension:'3d'};assert.ok(completionCandidates('Norm',opts).some(x=>x.insert==='Normal()'));assert.deepEqual(argumentContext('Foot(',5,opts).args,['point','line or plane']);assert.deepEqual(argumentContext('Foot(',5).args,['point','line']);});
test('typed sections remain circles through tangency, and undefined parents are still valid references',()=>{
 const d=seed(),t=add(d,'t=Slider(0,2,0.1,1)');
 add(d,'G=(0,0,t)');add(d,'H=(1,0,t)');add(d,'I=(0,1,t)');add(d,'J=Plane(G,H,I)');
 const section=add(d,'X=Intersect(J,S)');const hit=add(d,'Y=Intersect(K,X,branch=0)');
 assert.equal(section.type,'planeSphereCircle');assert.equal(hit.type,'lineCircleIntersection');
 assert.equal(resolve(d).get(section.id),null);assert.equal(resolve(d).get(hit.id),null);
 t.value=0.5;assert.ok(resolve(d).get(section.id));assert.equal(resolve(d).get(hit.id),null);
 add(d,'N=Normal(O,J)');assert.ok(resolve(d).get(d.scene3d.geometry.at(-1).id));
 t.value=2;assert.equal(resolve(d).get(section.id),null);
 t.value=0;assert.equal(resolve(d).get(section.id).radius,1);
 assert.equal(expr(d,section),'Intersect(J, S)');
});
test('line direction, not screen order, determines branch; toolbar relations use the same formatter',()=>{
 const d=seed(),f=add(d,'J=Line(A,D)'),x=add(d,'X=Intersect(J,S,branch=0)'),y=add(d,'Y=Intersect(L,S,branch=0)');
 const r=resolve(d);assert.deepEqual(r.get(x.id).xyz,[1,0,0]);assert.deepEqual(r.get(y.id).xyz,[-1,0,0]);
 const g=d.scene3d.geometry;const plane=g.find(o=>o.name==='P'),point=g.find(o=>o.name==='C');
 const [toolbar]=spatialRelationCandidates(g,'normalPlane',[point.id,plane.id]);g.push(toolbar);
 assert.equal(expr(d,toolbar),'Normal(C, P)');assert.equal(edit(d,toolbar.id,'Normal(B,P)'),toolbar);
 assert.equal(toolbar.refs[0],g.find(o=>o.name==='B').id);
});
test('near misses and genuine near secants remain distinct at multiple geometric scales',()=>{
 for(const scale of [1e-9,1,1e6]){
  const d=newDoc();d.settings.plot3dEnabled=true;
  for(const s of [`O=(0,0,0)`,`A=(${scale},0,0)`,`B=(${-2*scale},${scale*(1-1e-12)},0)`,`C=(${2*scale},${scale*(1-1e-12)},0)`,`D=(${-2*scale},${scale*(1+1e-12)},0)`,`E=(${2*scale},${scale*(1+1e-12)},0)`,'S=Sphere(O,A)','L=Line(B,C)','K=Line(D,E)'])add(d,s);
  const x=add(d,'Intersect(L,S,branch=0)'),y=add(d,'Intersect(L,S,branch=1)'),z=add(d,'Intersect(K,S,branch=0)');
  const r=resolve(d);assert.ok(r.get(x.id).xyz[0]<-1e-6*scale);assert.ok(r.get(y.id).xyz[0]>1e-6*scale);assert.equal(r.get(z.id),null);
 }
});
