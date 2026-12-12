import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit3DAlgebra as add,spatialConstructionExpression as expr,applySpatialConstructionExpression as edit} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {captureSpatialSelection,pasteSpatialSelection} from '../src/spatial_clipboard.mjs';
const scene=()=>{const d=newDoc();d.settings.plot3dEnabled=true;d.scene3d.geometry=[];return d;};
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-9,`${x} != ${y}`);
test('fixed-length segment follows direction, survives transforms and edit',()=>{
 const d=scene(),a=add(d,'A=(0,0,0)'),b=add(d,'B=(0,3,4)'),s=add(d,'S=FixedLength(A,B,length=10)');
 const shape=o=>resolveGeometry3D(d.scene3d.geometry).get(o.id);
 assert.deepEqual(shape(s).b,[0,6,8]);assert.equal(expr(d,s),'FixedLength(A, B, length=10)');
 const t=add(d,'T=Dilate(S,A,amount=2)');near(shape(t).length,20);b.xyz=[0,0,0];assert.equal(shape(s),null);b.xyz=[3,0,0];near(shape(s).length,10);
 validateDoc(JSON.parse(JSON.stringify(d)));const before=JSON.stringify(d);assert.throws(()=>edit(d,s.id,'FixedLength(A,B,length=-1)'));assert.equal(JSON.stringify(d),before);
 edit(d,s.id,'Segment(A,B)');assert.equal(s.length,undefined);near(shape(s).length,3);
});
test('regular polygon in arbitrary plane, transformations and clipboard',()=>{
 const d=scene(),a=add(d,'A=(0,0,0)'),b=add(d,'B=(1,0,1)'),c=add(d,'C=(0,1,0)'),p=add(d,'P=RegularPolygon(A,B,C,sides=6)');
 const shape=o=>resolveGeometry3D(d.scene3d.geometry).get(o.id);const r=shape(p);assert.equal(r.vertices.length,6);for(let i=0;i<6;i++){const v=r.vertices[i],w=r.vertices[(i+1)%6];near(v[0],v[2]);near(Math.hypot(...v),Math.SQRT2);near(Math.hypot(...v.map((x,k)=>x-w[k])),Math.SQRT2);}
 near(r.area,3*Math.sqrt(3));assert.equal(expr(d,p),'RegularPolygon(A, B, C, sides=6)');const t=add(d,'T=Dilate(P,A,amount=2)');near(shape(t).area,r.area*4);
 const clip=captureSpatialSelection(d,[p.id]),ids=pasteSpatialSelection(d,clip);assert.equal(shape(d.scene3d.geometry.find(o=>o.id===ids[0])).vertices.length,6);
 validateDoc(JSON.parse(JSON.stringify(d)));c.xyz=[2,0,2];assert.equal(shape(p),null);c.xyz=[0,1,0];assert.ok(shape(p));edit(d,p.id,'Polygon(A,B,C)');assert.equal(p.sides,undefined);assert.equal(shape(p).vertices.length,3);
});
