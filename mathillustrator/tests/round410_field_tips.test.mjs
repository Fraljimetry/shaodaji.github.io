import test from 'node:test';
import assert from 'node:assert/strict';
import {projectedArrow} from '../src/export_fidelity.mjs';
const near=(x,y,e=1e-9)=>assert.ok(Math.abs(x-y)<=e,`${x} != ${y}`);
test('field tips stay at projected endpoints and shafts fit entirely inside head at join',()=>{
 for(const length of [.51,1,2,5,10,40,500])for(const width of [.1,1.5,5.5,12])for(let i=0;i<32;i++){
  const t=i*Math.PI/16,u=[Math.cos(t),Math.sin(t)],n=[-u[1],u[0]],a=[200,-100],b=a.map((v,j)=>v+length*u[j]);
  const q=projectedArrow({start:[...a,-1],end:[...b,1],width});assert.ok(q);
  assert.deepEqual(q.b,b);assert.deepEqual(q.a,a);assert.equal(q.outline.length,7);assert.deepEqual(q.outline[3],b);
  const base=q.left.map((v,j)=>(v+q.right[j])/2),axis=p=>p.reduce((v,x,j)=>v+(x-a[j])*u[j],0),trans=p=>p.reduce((v,x,j)=>v+(x-a[j])*n[j],0);
  const h=length-axis(base),half=Math.abs(trans(q.left));assert.ok(h>0&&h<=length*.70000001);near(trans(base),0);near(trans(q.shaftEnd),0);
  assert.ok(axis(q.shaftEnd)>axis(base)&&axis(q.shaftEnd)<length);assert.ok(q.width/2<=half*.9+1e-10);assert.ok(q.width<=width);
  for(const p of q.outline){assert.ok(p.every(Number.isFinite));assert.ok(axis(p)>=-1e-9&&axis(p)<=length+1e-9);}
 }
});
test('invalid and invisible projections are rejected',()=>{
 for(const end of [[0,0],[.1,.1],[Infinity,0],[NaN,1]])assert.equal(projectedArrow({start:[0,0],end}),null);
});
