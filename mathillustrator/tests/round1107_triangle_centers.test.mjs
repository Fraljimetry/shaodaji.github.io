import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit3DAlgebra as add,applySpatialConstructionExpression as edit,spatialConstructionExpression as expr} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {spatialTriangleCenter} from '../src/geometry3d_constructions.mjs';
import {completionCandidates,argumentContext} from '../src/input_assist.mjs';
const near=(a,b)=>a.forEach((x,i)=>assert.ok(Math.abs(x-b[i])<1e-10,`${a} != ${b}`));
// A 3-4-5 triangle embedded in a tilted plane by an orthonormal map.
const map=([x,y])=>[10+x*.6,20+x*.8,30+y];
const points=[[0,0],[4,0],[0,3]].map(map);
const expected={centroid:[4/3,1],circumcenter:[2,1.5],orthocenter:[0,0],incenter:[1,1],excenterA:[6,6],excenterB:[-2,2],excenterC:[3,-3]};
for(const [kind,xy] of Object.entries(expected))test(`spatial ${kind} in tilted plane`,()=>{
 near(spatialTriangleCenter(points,kind).xyz,map(xy));
 near(spatialTriangleCenter(points.map(p=>p.map(v=>v*2)),kind).xyz,map(xy).map(v=>v*2));
});
test('center edits, dependency recovery, validation and completion',()=>{
 const d=newDoc();const [a,b,c]=points.map((p,i)=>add(d,`${'ABC'[i]}=(${p.join(',')})`));
 const q=add(d,'Q=TriangleCenter(A,B,C,centerKind="incenter")');
 const pos=()=>resolveGeometry3D(d.scene3d.geometry).get(q.id)?.xyz;
 near(pos(),map([1,1]));assert.equal(expr(d,q),'TriangleCenter(A, B, C, centerKind="incenter")');
 const saved=JSON.stringify(d);assert.throws(()=>edit(d,q.id,'TriangleCenter(A,B,C,centerKind="bad")'));assert.equal(JSON.stringify(d),saved);
 assert.throws(()=>edit(d,q.id,'TriangleCenter(A,B,Q)'));assert.equal(JSON.stringify(d),saved);
 const old=c.xyz;c.xyz=b.xyz;assert.equal(pos(),undefined);c.xyz=old;near(pos(),map([1,1]));
 edit(d,q.id,'TriangleCenter(A,B,C,centerKind="circumcenter")');near(pos(),map([2,1.5]));
 validateDoc(JSON.parse(JSON.stringify(d)));const options={kind:'algebra',dimension:'3d'};assert.ok(completionCandidates('TriangleCenter',options).some(x=>x.insert==='TriangleCenter()'));assert.ok(argumentContext('TriangleCenter(',15,options)?.args.length);
});
