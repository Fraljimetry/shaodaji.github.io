import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc} from '../src/model.mjs';
import {submit3DAlgebra as add,spatialConstructionExpression as expr,applySpatialConstructionExpression as edit} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D,validateGeometry3D} from '../src/geometry3d_model.mjs';
import {spatialQuadrilateral,spatialConstructionPaths} from '../src/geometry3d_constructions.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`);
test('oblique rectangle projects height perpendicular to the edge',()=>{
 const r=spatialQuadrilateral([[0,0,0],[1,1,0],[2,2,3]],'rectangle');
 near(r.area,3*Math.sqrt(2));r.vertices.flat().forEach((v,i)=>near(v,[0,0,0,1,1,0,1,1,3,0,0,3][i]));assert.equal(spatialConstructionPaths('polygon',r).flat().length,5);
});
test('parallelogram uses consecutive vertices',()=>{
 const r=spatialQuadrilateral([[0,0,0],[1,1,0],[2,1,3]],'parallelogram');assert.deepEqual(r.vertices,[[0,0,0],[1,1,0],[2,1,3],[1,0,3]]);near(r.area,Math.sqrt(19));
});
test('algebra, JSON, recovery, transformation, edit and validation',()=>{
 const d=newDoc();d.settings.plot3dEnabled=true;d.scene3d.geometry=[];
 const a=add(d,'A=(0,0,0)'),b=add(d,'B=(1,1,0)'),c=add(d,'C=(2,2,3)'),r=add(d,'R=Rectangle(A,B,C)');
 const objects=d.scene3d.geometry,shape=o=>resolveGeometry3D(objects).get(o.id);
 assert.equal(expr(d,r),'Rectangle(A, B, C)');const t=add(d,'T=Dilate(R,A,amount=2)');near(shape(t).area,4*shape(r).area);
 assert.deepEqual(resolveGeometry3D(JSON.parse(JSON.stringify(objects))),resolveGeometry3D(objects));
 c.xyz=[2,2,0];assert.equal(shape(r),null);c.xyz=[2,2,3];assert.ok(shape(r));
 edit(d,r.id,'Parallelogram(A,B,C)');assert.equal(expr(d,r),'Parallelogram(A, B, C)');edit(d,r.id,'Polygon(A,B,C)');assert.equal(r.polygonKind,undefined);
 assert.throws(()=>validateGeometry3D([...objects,{id:'bad',type:'polygon',refs:[a.id,b.id,c.id],polygonKind:'square'}]));
});
