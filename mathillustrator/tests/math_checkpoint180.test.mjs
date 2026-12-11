import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {regularPolygonVertices,shapeVerticesFromPoints} from '../src/model.mjs';
import {focalEllipseParameters} from '../src/numeric_geometry.mjs';
const near=(a,b)=>assert.ok(Math.abs(a/b-1)<2e-12,`${a} != ${b}`);
const A=[0,0,0],B=[2,0,0],C=[0,3,0],D=[0,0,4];
const solids=[['tetrahedron',[A,B,C,D],4],['cuboid',[A,B,C,D],24],['prism',[A,B,C,D],12],['pyramid',[A,B,[2,3,0],C,D],8],['cylinder',[A,D,[3,0,0]],36*Math.PI],['cone',[A,D,[3,0,0]],12*Math.PI]];
for(const [type,points,volume] of solids)test(`${type} scale, degeneration and exact recovery`,()=>{
 for(const k of [1e-90,1e-30,1e-9,1,1e6]){
  const objects=points.map((p,i)=>({id:`p${i}`,type:'point',xyz:p.map(v=>v*k)}));
  objects.push({id:'s',type,refs:objects.map(o=>o.id)});
  const get=()=>resolveGeometry3D(objects).get('s');const before=get();assert.ok(before,`${type} ${k}`);near(before.volume,volume*k*k*k);
  const last=objects[points.length-1],xyz=last.xyz;last.xyz=[0,0,0];assert.equal(get(),null);last.xyz=xyz;assert.deepEqual(get(),before);
 }
});
for(const k of [1e-300,1e-150,1e-9,1,1e8])test(`planar shape and focal ellipse recovery at ${k}`,()=>{
 const a=[0,0],b=[2*k,0],c=[2*k,3*k];
 assert.equal(regularPolygonVertices(a,b,7).length,7);assert.deepEqual(regularPolygonVertices(a,a,7),[]);
 for(const type of ['rectangle','parallelogram']){const v=shapeVerticesFromPoints(type,[a,b,c]);assert.equal(v.length,4);assert.ok(v.flat().every(Number.isFinite));assert.deepEqual(shapeVerticesFromPoints(type,[a,b,[3*k,0]]),[]);assert.deepEqual(shapeVerticesFromPoints(type,[a,b,c]),v);}
 const ellipse=focalEllipseParameters([[-k,0],[k,0],[0,2*k]]);assert.ok(ellipse);near(ellipse.rx,Math.sqrt(5)*k);near(ellipse.ry,2*k);assert.equal(focalEllipseParameters([[-k,0],[k,0],[0,0]]),null);
});

test('planar coordinate domain and independent extreme ellipse kernel',()=>{
 for(const k of [1e9,1e100,1e300]){
  assert.deepEqual(regularPolygonVertices([0,0],[2*k,0],7),[]);
  assert.deepEqual(shapeVerticesFromPoints('rectangle',[[0,0],[2*k,0],[2*k,3*k]]),[]);
  const e=focalEllipseParameters([[-k,0],[k,0],[0,2*k]]);assert.ok(e);near(e.rx,Math.sqrt(5)*k);near(e.ry,2*k);
 }
});
