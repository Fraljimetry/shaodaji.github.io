import test from 'node:test';
import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';
import {convexPolytope} from '../src/geometry3d_polytope.mjs';
import {spatialPolyhedralSection} from '../src/geometry3d_solids.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit3DAlgebra} from '../src/construction_expression3d.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b)),`${a} != ${b}`);
const cube=Array.from({length:8},(_,i)=>[i&1,(i>>1)&1,(i>>2)&1]);
test('64 extreme vertices on sphere: closed topology, finite section and permutation invariance',()=>{
 const p=Array.from({length:64},(_,i)=>{const z=1-2*(i+.5)/64,r=Math.sqrt(1-z*z),a=i*Math.PI*(3-Math.sqrt(5));return [r*Math.cos(a),r*Math.sin(a),z];});
 const t=performance.now(),h=convexPolytope(p);assert.ok(h);assert.equal(h.vertices.length,64);assert.equal(h.vertices.length-h.edges.length+h.faces.length,2);const elapsed=performance.now()-t;
 const reversed=convexPolytope([...p].reverse());assert.ok(reversed);near(h.volume,reversed.volume);near(h.surfaceArea,reversed.surfaceArea);
 for(let i=-9;i<=9;i++){const s=spatialPolyhedralSection(h,{origin:[0,0,i/10],normal:[0,0,1]});assert.ok(s?.area>0);assert.ok(s.vertices.every(p=>p.every(Number.isFinite)));}
 console.log('64-vertex hull ms',elapsed.toFixed(1));
});
test('64-point cube with interior points: repeated updates and analytic section',()=>{
 const p=[...cube,...Array.from({length:56},(_,i)=>[(i%7+1)/8,(Math.floor(i/7)%7+1)/8,.4])];const t=performance.now();
 for(let j=0;j<12;j++){const k=1+j/10,h=convexPolytope(p.map(q=>q.map(x=>x*k)));assert.ok(h);assert.equal(h.faces.length,6);near(h.volume,k**3);near(h.surfaceArea,6*k*k);const s=spatialPolyhedralSection(h,{origin:[0,0,k/2],normal:[0,0,1]});near(s.area,k*k);}
 console.log('12 max-input hull and section updates ms',(performance.now()-t).toFixed(1));
});
test('spatial dependency chain, transformations, roundtrip and recovery',()=>{
 const d=newDoc();for(const s of ['O=(0,0,0)','A=(2,0,0)','B=(0,2,0)','C=(0,0,2)','P=Polytope(O,A,B,C)','V=Vector(O,A)','Q=Translate(P,V)','R=Dilate(Q,O,amount=2)'])submit3DAlgebra(d,s);
 const objs=d.scene3d.geometry;const [o,a,b,c,p,v,q,r]=objs;let prev=r;
 for(let i=0;i<60;i++){const next={...q,id:`stress${i}`,name:`T_${i}`,refs:[prev.id,v.id]};objs.push(next);prev=next;}
 const t=performance.now();for(let j=0;j<8;j++){c.xyz=[0,0,2+j/10];const h=resolveGeometry3D(objs);near(h.get(prev.id).volume,h.get(p.id).volume*8);}
 const restored=validateDoc(JSON.parse(JSON.stringify(d)));assert.ok(resolveGeometry3D(restored.scene3d.geometry).get(prev.id));c.xyz=[0,0,0];assert.equal(resolveGeometry3D(objs).get(prev.id),null);c.xyz=[0,0,2];assert.ok(resolveGeometry3D(objs).get(prev.id));console.log('60 chained transforms, 8 updates and recovery ms',(performance.now()-t).toFixed(1));
});
