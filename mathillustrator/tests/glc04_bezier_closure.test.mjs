import test from 'node:test';
import assert from 'node:assert/strict';
import {bezierClosure,sampleBezier} from '../src/bezier_closure.mjs';
import {r50SourceShape,generalCrossings} from '../src/geometry_round50.mjs';
for(const points of [[[0,0],[0,2],[3,2],[3,0]],[[0,0,0],[0,2,1],[3,2,2],[3,0,4]]]){
 test(`closure preserves endpoint derivatives in ${points[0].length}D`,()=>{
 const [a,b,c,d]=points,[e,f,g,h]=bezierClosure(points),sub=(p,q)=>p.map((v,i)=>v-q[i]);
 assert.deepEqual(e,d);assert.deepEqual(h,a);assert.deepEqual(sub(f,e),sub(d,c));assert.deepEqual(sub(h,g),sub(b,a));
 const open=sampleBezier(points,32),closed=sampleBezier(points,32,true);assert.deepEqual(closed.slice(0,33),open);assert.deepEqual(closed.at(-1),a);assert.equal(closed.length,65);
 });
}
test('planar source shape includes curved return path',()=>{
 const p=[[0,0],[0,2],[3,2],[3,0]],o={type:'bezier',closed:true};
 const path=r50SourceShape(o,{points:()=>p,line:()=>null,circle:()=>null},32);assert.equal(path.length,65);assert.ok(path[48][1]<0);assert.deepEqual(path.at(-1),p[0]);
});
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit3DAlgebra} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {spatialConstructionPaths} from '../src/geometry3d_constructions.mjs';
test('spatial closure is rendered, persisted and inherited by transforms',()=>{
 const d=newDoc();d.settings.plot3dEnabled=true;
 for(const input of ['A=(0,0,0)','B=(0,2,1)','C=(3,2,2)','D=(3,0,4)','K=Bezier(A,B,C,D)','V=Vector(A,D)','T=Translate(K,V)'])submit3DAlgebra(d,input);
 const k=d.scene3d.geometry.find(o=>o.name==='K'),t=d.scene3d.geometry.find(o=>o.name==='T');
 const get=()=>resolveGeometry3D(d.scene3d.geometry);
 const open=spatialConstructionPaths('bezier',get().get(k.id))[0];assert.equal(open.length,33);
 k.closed=true;const r=get(),path=spatialConstructionPaths('bezier',r.get(k.id))[0];assert.equal(path.length,65);assert.deepEqual(path.slice(0,33),open);assert.deepEqual(path.at(-1),path[0]);assert.equal(r.get(t.id).closed,true);
 assert.equal(validateDoc(JSON.parse(JSON.stringify(d))).scene3d.geometry.find(o=>o.id===k.id).closed,true);
 k.closed='yes';assert.throws(()=>validateDoc(d),/closure flag/);
});
