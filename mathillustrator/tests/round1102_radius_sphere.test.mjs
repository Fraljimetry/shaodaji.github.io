import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit3DAlgebra as add,spatialConstructionExpression as expr,applySpatialConstructionExpression as edit} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D,validateGeometry3D} from '../src/geometry3d_model.mjs';
import {captureSpatialSelection,pasteSpatialSelection} from '../src/spatial_clipboard.mjs';
const scene=()=>{const d=newDoc();d.settings.plot3dEnabled=true;d.scene3d.geometry=[];return d;};
test('center-radius sphere: native definition, roundtrip, editing, and dependency movement',()=>{
 const d=scene(),a=add(d,'A=(1,2,3)'),b=add(d,'B=(4,2,3)'),s=add(d,'S=Sphere(A,radius=2)');
 const shape=()=>resolveGeometry3D(d.scene3d.geometry).get(s.id);
 assert.deepEqual(shape(),{center:[1,2,3],radius:2});assert.equal(expr(d,s),'Sphere(A, radius=2)');
 assert.equal(validateDoc(JSON.parse(JSON.stringify(d))).scene3d.geometry.find(o=>o.id===s.id).radius,2);
 a.xyz=[2,3,4];assert.deepEqual(shape().center,[2,3,4]);
 edit(d,s.id,'Sphere(A,B)');assert.equal(s.radius,undefined);assert.equal(shape().radius,Math.sqrt(6));
 edit(d,s.id,'Sphere(A,radius=5)');assert.equal(shape().radius,5);
 const before=JSON.stringify(d);for(const text of ['Sphere(A,radius=0)','Sphere(A,radius=-1)','Sphere(A,B,radius=2)','Sphere(S,radius=2)']){assert.throws(()=>edit(d,s.id,text));assert.equal(JSON.stringify(d),before);}
 const clip=captureSpatialSelection(d,[s.id]), ids=pasteSpatialSelection(d,clip);assert.equal(resolveGeometry3D(d.scene3d.geometry).get(ids[0]).radius,5);
});
test('numeric sphere transformations and validation',()=>{
 const d=scene();add(d,'A=(1,0,0)');add(d,'O=(0,0,0)');const s=add(d,'S=Sphere(A,radius=2)'),t=add(d,'T=Dilate(S,O,amount=3)'),u=add(d,'U=Dilate(T,O,amount=2)');
 const r=resolveGeometry3D(d.scene3d.geometry);assert.deepEqual(r.get(t.id),{center:[3,0,0],radius:6});assert.deepEqual(r.get(u.id),{center:[6,0,0],radius:12});
 assert.throws(()=>validateGeometry3D(d.scene3d.geometry.map(o=>o.id===s.id?{...o,radius:-2}:o)));
});
