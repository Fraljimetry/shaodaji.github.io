import test from 'node:test';
import assert from 'node:assert/strict';
import {sampleExplicitPlot} from '../src/plot.mjs';
import {newScene3D,add3DPlot,sample3DPlot} from '../src/plot3d.mjs';

// Analytic references, not hashes of an earlier sampler. The screen-space
// bounds apply to these smooth fixtures, not arbitrary discontinuous functions.
test('explicit smooth curves: independent screen-space chord error and preset budgets',()=>{
 const x=p=>(p-400)/100,y=v=>300-20*v;
 for(const fn of [u=>u*u,u=>Math.sin(8*u),u=>Math.exp(-u*u)]){
  let previousError=Infinity,previousCount=0;
  for(const quality of ['fast','balanced','detailed']){
   const r=sampleExplicitPlot(fn,x,y,800,600,{quality,maxEvaluations:10000});
   assert.equal(r.limited,false);assert.equal(r.segments.length,1);assert.equal(r.breaks,0);
   const points=r.segments[0];assert.equal(points[0][0],0);assert.equal(points.at(-1)[0],800);
   let error=0;
   for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i];assert.ok(a[0]<b[0]);
    for(const t of [.25,.5,.75]){
     const px=a[0]+t*(b[0]-a[0]);error=Math.max(error,Math.abs(a[1]+t*(b[1]-a[1])-y(fn(x(px)))));
    }
   }
   assert.ok(error<.25&&error<=previousError+1e-10,{quality,error,previousError});
   assert.ok(r.evaluations>=previousCount&&r.evaluations<=10000);
   previousError=error;previousCount=r.evaluations;
  }
 }
});
test('explicit plot budget exhaustion is reported and never emits nonfinite vertices',()=>{
 const r=sampleExplicitPlot(x=>Math.sin(100*x),p=>p/100,v=>300-100*v,800,600,{quality:'detailed',maxEvaluations:25});
 assert.equal(r.limited,true);assert.equal(r.evaluations,25);
 assert.ok(r.segments.every(s=>s.length>=2&&s.every(p=>p.every(Number.isFinite))));
});
test('spatial planar graph and parametric sphere vertices obey their analytic equations',()=>{
 const cases=[['surface3d',['2*x-3*y+1'],([x,y,z])=>Math.abs(z-(2*x-3*y+1))],['parametric3d',['cos(u)*sin(v)','sin(u)*sin(v)','cos(v)'],v=>Math.abs(Math.hypot(...v)-1)]];
 for(const [kind,expr,residual] of cases){
  const p=add3DPlot(newScene3D(),kind,expr);
  for(const detail of [12,24,48]){
   const r=sample3DPlot(p,detail);assert.equal(r.limited,false);assert.ok(r.faces.length>0&&r.evaluations<1000000);
   for(const face of r.faces)for(const v of face){assert.ok(v.every(Number.isFinite));assert.ok(residual(v)<1e-12,{kind,v});}
  }
 }
});
test('implicit sphere vertex error decreases with sampling detail under bounded evaluation counts',()=>{
 const p=add3DPlot(newScene3D(),'implicit3d',['x*x+y*y+z*z=4']);
 let previousError=Infinity,previousCount=0;
 for(const detail of [12,24,48]){
  const r=sample3DPlot(p,detail);assert.equal(r.limited,false);assert.ok(r.faces.length>0);
  let error=0;for(const face of r.faces)for(const v of face)error=Math.max(error,Math.abs(Math.hypot(...v)-2));
  assert.ok(error<.001&&error<previousError,{detail,error,previousError});
  assert.ok(r.evaluations>previousCount&&r.evaluations<1000000);
  previousError=error;previousCount=r.evaluations;
 }
});
