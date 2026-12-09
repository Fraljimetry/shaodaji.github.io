import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submitAlgebra,submit3DAlgebra} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
const scene=()=>{const d=newDoc();d.settings.plot3dEnabled=true;d.scene3d.geometry=[];return d;};
test('dimension dispatch and constant scalar grammar',()=>{
 const d=scene();const a=submitAlgebra(d,'A = (sqrt(4), -2^2, pi)');assert.deepEqual(a.xyz,[2,-4,Math.PI]);
 assert.deepEqual(submitAlgebra(d,'Point(1, 2, 3)').xyz,[1,2,3]);
 d.settings.plot3dEnabled=false;assert.deepEqual(submitAlgebra(d,'A = (2, 3)').xy,[2,3]);assert.equal(d.scene3d.geometry.length,2);
});
test('elementary constructor interoperability and live references',()=>{
 const d=scene(),g=d.scene3d.geometry;g.push({id:'g1',type:'point',xyz:[0,0,0]});
 const b=submitAlgebra(d,'B = (2, 0, 0)'),c=submitAlgebra(d,'C = (0, 2, 0)');
 for(const [kind,type,args] of [['Segment','segment','g1,B'],['Line','line','g1,B'],['Ray','ray','g1,B'],['Vector','arrow','g1,B'],['Midpoint','midpoint','g1,B'],['Triangle','triangle','g1,B,C'],['Polygon','polygon','g1,B,C'],['Plane','plane','g1,B,C'],['Circle','circle','g1,B,C'],['Sphere','sphere','g1,B']]){
  const o=submitAlgebra(d,`${kind}(${args})`);assert.equal(o.type,type);assert.ok(resolveGeometry3D(g).get(o.id));
 }
 const m=submitAlgebra(d,'M = Midpoint(B,C)');b.name='Renamed';b.xyz=[4,0,0];assert.deepEqual(resolveGeometry3D(g).get(m.id).xyz,[2,1,0]);
 assert.deepEqual(validateDoc(JSON.parse(JSON.stringify(d))).scene3d.geometry,g);
});
test('failed submissions do not mutate document or consume IDs',()=>{
 const d=scene();submitAlgebra(d,'A=(0,0,0)');submitAlgebra(d,'B=(1,0,0)');submitAlgebra(d,'L=Line(A,B)');
 for(const s of ['A=(1,2,3)','g4=(1,2,3)','(1,2)','Point(1,2,3,4)','Point(1/0,0,0)','Point(t,0,0)','Line(A,Z)','Line(A,L)','Circle(A,B)','Line(A,B,branch=0)','unknown(A,B)','Line(A,B) junk','Point(1e9,0,0)']){
  const old=JSON.stringify(d);assert.throws(()=>submit3DAlgebra(d,s),undefined,s);assert.equal(JSON.stringify(d),old,s);
 }
 assert.equal(submitAlgebra(d,'(2,3,4)').id,'g4');
});
test('degenerate definitions recover without identity replacement',()=>{
 const d=scene(),g=d.scene3d.geometry;const a=submitAlgebra(d,'A=(0,0,0)'),b=submitAlgebra(d,'B=(0,0,0)'),l=submitAlgebra(d,'L=Line(A,B)');assert.equal(resolveGeometry3D(g).get(l.id),null);b.xyz=[1,0,0];assert.ok(resolveGeometry3D(g).get(l.id));assert.equal(g[2],l);
});
test('legacy duplicate effective names fail closed',()=>{
 const d=scene();d.scene3d.geometry.push({id:'g1',type:'point',xyz:[0,0,0],name:'A'},{id:'g2',type:'point',xyz:[1,0,0],name:'A'});assert.throws(()=>submitAlgebra(d,'Line(A,A)'),/Ambiguous/);
});

test('lazy geometry initialization is atomic',()=>{const d=newDoc();d.settings.plot3dEnabled=true;const before=JSON.stringify(d);assert.throws(()=>submitAlgebra(d,'(1,2)'));assert.equal(JSON.stringify(d),before);assert.equal(submitAlgebra(d,'(1,2,3)').id,'g1');assert.equal(d.scene3d.geometry.length,1);});
