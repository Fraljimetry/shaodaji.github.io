import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit3DAlgebra as add,applySpatialConstructionExpression as edit,spatialConstructionExpression as expr} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
const seed=()=>{const d=newDoc();for(const s of ['O=(0,0,0)','A=(1,0,0)','B=(0,1,0)','C=(0,0,1)','V=Vector(O,A)','L=Line(O,C)','P=Plane(O,A,B)','S=Sphere(O,A)'])add(d,s);return d;};
const resolve=d=>resolveGeometry3D(d.scene3d.geometry);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-12,`${a} != ${b}`);
test('point transformations and measurement constructors roundtrip',()=>{const d=seed();for(const [s,expected] of [['Translate(B,V)',[1,1,0]],['Reflect(C,P)',[0,0,-1]],['Rotate(A,L,amount=pi/2)',[0,1,0]],['Dilate(A,O,amount=-2)',[-2,0,0]],['AxialReflection(A,L)',[-1,0,0]],['PointReflection(A,O)',[-1,0,0]]]){const o=add(d,s);resolve(d).get(o.id).xyz.forEach((v,i)=>near(v,expected[i]));const old=structuredClone(o);edit(d,o.id,expr(d,o));assert.deepEqual(o,old);}
for(const [s,value] of [['Distance(O,A)',1],['Angle(A,O,B)',Math.PI/2],['Angle(L,P)',Math.PI/2],['Volume(S)',4*Math.PI/3],['SurfaceArea(S)',4*Math.PI]]){const o=add(d,s);near(resolve(d).get(o.id).value,value);edit(d,o.id,expr(d,o));}validateDoc(JSON.parse(JSON.stringify(d)));});
test('whole-object definition edits preserve identity and remove obsolete transform metadata',()=>{const d=seed(),o=add(d,'T=Dilate(S,O,amount=2)');near(resolve(d).get(o.id).radius,2);assert.equal(expr(d,o),'Dilate(S, O, amount=2)');edit(d,o.id,'Translate(S,V)');assert.equal(o.transformParameter,undefined);assert.deepEqual(resolve(d).get(o.id).center,[1,0,0]);edit(d,o.id,'Sphere(O,B)');assert.equal(o.transform,undefined);near(resolve(d).get(o.id).radius,1);assert.equal(o.name,'T');});
test('invalid roles, unknown amounts and cycles are atomic',()=>{const d=seed(),o=add(d,'T=Dilate(S,O,amount=2)'),before=JSON.stringify(d);for(const s of ['Rotate(A,L)','Rotate(A,L,amount=t)','Rotate(A,P,amount=1)','Translate(A,V,amount=1)','Volume(A)','Dilate(S,O,amount=1/0)']){assert.throws(()=>add(d,s));assert.equal(JSON.stringify(d),before);}assert.throws(()=>edit(d,o.id,'Translate(T,V)'));assert.equal(JSON.stringify(d),before);});
