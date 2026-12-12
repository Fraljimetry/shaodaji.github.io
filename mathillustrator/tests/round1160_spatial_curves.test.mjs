import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc} from '../src/model.mjs';
import {submit3DAlgebra as add,spatialConstructionExpression as expr} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {resolveSpatialConstruction as resolve,spatialConstructionPaths as paths} from '../src/geometry3d_constructions.mjs';
const pts=[[0,0,0],[1,2,3],[2,-1,4],[4,0,1]];
for(const [type,command] of [['polyline','Polyline'],['bezier','Bezier'],['spline','Spline'],['closedSpline','ClosedSpline']])test(type+' native dependency and transformation',()=>{
 const d=newDoc();d.settings.plot3dEnabled=true;d.scene3d.geometry=[];
 for(let i=0;i<4;i++)add(d,`${'ABCD'[i]}=(${pts[i]})`);
 const o=add(d,`K=${command}(A,B,C,D)`), t=add(d,'T=Dilate(K,A,amount=2)');
 const get=o=>resolveGeometry3D(d.scene3d.geometry).get(o.id);
 assert.equal(expr(d,o),`${command}(A, B, C, D)`);
 const [p]=paths(type,get(o));const [q]=paths(type,get(t));
 assert.deepEqual(p[0],pts[0]);assert.deepEqual(p.at(-1),type==='closedSpline'?pts[0]:pts[3]);
 assert.equal(p.length,q.length);assert.ok(q.every((v,i)=>v.every((x,j)=>Math.abs(x-2*p[i][j])<1e-10)));
 assert.deepEqual(resolveGeometry3D(JSON.parse(JSON.stringify(d.scene3d.geometry))),resolveGeometry3D(d.scene3d.geometry));
 assert.equal(resolve(type,pts.map(()=>[0,0,0])),null);
});
test('spline interpolates all vertices; Bezier does not require coplanarity',()=>{
 const [p]=paths('spline',resolve('spline',pts));for(const v of pts)assert.ok(p.some(q=>q.every((x,i)=>x===v[i])));
 assert.ok(resolve('bezier',pts));assert.equal(resolve('bezier',pts.slice(0,3)),null);
});
