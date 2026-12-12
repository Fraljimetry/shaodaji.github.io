import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc} from '../src/model.mjs';
import {submit3DAlgebra as add,spatialConstructionExpression as expr,applySpatialConstructionExpression as edit} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D,validateGeometry3D} from '../src/geometry3d_model.mjs';
import {spatialOrientedCircle} from '../src/geometry3d_constructions.mjs';
test('oriented circles in oblique plane',()=>{
 const p=[[0,0,0],[2,2,0],[0,0,3]],c=spatialOrientedCircle(p,'center'),d=spatialOrientedCircle(p,'diameter');
 assert.deepEqual(c.center,[0,0,0]);assert.deepEqual(d.center,[1,1,0]);assert.equal(c.radius,Math.sqrt(8));assert.equal(d.radius,Math.sqrt(2));assert.equal(spatialOrientedCircle([p[0],p[1],p[1]],'center'),null);
});
test('algebra, edits, chained transformations and recovery',()=>{
 const d=newDoc();d.settings.plot3dEnabled=true;d.scene3d.geometry=[];
 const a=add(d,'A=(0,0,0)'),b=add(d,'B=(2,0,0)'),c=add(d,'C=(0,0,3)'),r=add(d,'R=CenterCircle(A,B,C)'),t=add(d,'T=Dilate(R,A,amount=2)'),u=add(d,'U=Dilate(T,A,amount=3)');
 const objects=d.scene3d.geometry,shape=o=>resolveGeometry3D(objects).get(o.id);
 assert.equal(expr(d,r),'CenterCircle(A, B, C)');assert.equal(shape(u).radius,12);
 assert.deepEqual(resolveGeometry3D(JSON.parse(JSON.stringify(objects))),resolveGeometry3D(objects));
 c.xyz=[4,0,0];assert.equal(shape(r),null);c.xyz=[0,0,3];assert.equal(shape(r).radius,2);
 edit(d,r.id,'DiameterCircle(A,B,C)');assert.equal(shape(r).radius,1);assert.equal(shape(u).radius,6);
 edit(d,r.id,'Circle(A,B,C)');assert.equal(r.circleKind,undefined);
 assert.throws(()=>validateGeometry3D([...objects,{id:'bad',type:'circle',refs:[a.id,b.id,c.id],circleKind:'other'}]));
});
test('explicit oriented radius preserves plane and expression roundtrip',()=>{
 const d=newDoc();d.settings.plot3dEnabled=true;d.scene3d.geometry=[];
 const a=add(d,'A=(0,0,0)'),b=add(d,'B=(2,0,0)'),c=add(d,'C=(0,0,3)'),r=add(d,'R=CenterCircle(A,B,C,radius=7)');
 const shape=()=>resolveGeometry3D(d.scene3d.geometry).get(r.id);
 assert.equal(shape().radius,7);assert.equal(expr(d,r),'CenterCircle(A, B, C, radius=7)');
 assert.equal(Math.abs(shape().normal[1]),1);b.xyz=[5,0,0];assert.equal(shape().radius,7);
 c.xyz=[4,0,0];assert.equal(shape(),null);c.xyz=[0,0,3];assert.equal(shape().radius,7);
 edit(d,r.id,'CenterCircle(A,B,C)');assert.equal(shape().radius,5);assert.equal(r.radius,undefined);
 assert.throws(()=>add(d,'S=DiameterCircle(A,B,C,radius=7)'));
});
test('slider radius resolves dynamically',()=>{
 const objects=[{id:'a',type:'point',xyz:[0,0,0]},{id:'b',type:'point',xyz:[2,0,0]},{id:'c',type:'point',xyz:[0,0,3]},{id:'r',type:'circle',refs:['a','b','c'],circleKind:'center',radiusExpr:'t+1'}];
 assert.equal(resolveGeometry3D(objects,{t:2}).get('r').radius,3);
 assert.equal(resolveGeometry3D(objects,{t:-1}).get('r'),null);
 assert.equal(resolveGeometry3D(objects,{t:4}).get('r').radius,5);
});
