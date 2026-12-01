import test from 'node:test';
import assert from 'node:assert/strict';
import {parseImplicit,sampleImplicitPlot,sampleImplicitColors,sampleDomainColors,sampleVectorField} from '../src/plot_modes.mjs';
import {sampleExplicitPlot} from '../src/plot.mjs';
import {compileRegionCondition,segmentInRegion} from '../src/region_condition.mjs';
const identity=x=>x;
const qualities=['fast','balanced','detailed'];
test('small closed circles survive bounded grid refinement',()=>{
 for(const quality of qualities)for(const offset of [.13,.37,.71])for(const radius of [2,4,8,16,32]){
  const c=96+offset*12,r=sampleImplicitPlot((x,y)=>(x-c)**2+(y-c)**2-radius**2,identity,identity,192,192,{quality});
  assert.ok(r.segments.length&&!r.limited);assert.ok(r.evaluations<=80000);
  assert.ok(r.segments.flat().every(([x,y])=>Math.abs(Math.hypot(x-c,y-c)-radius)<.002));
 }
});
test('parsed repeated zero sets retain true lines and scalar semantics',()=>{
 for(const quality of qualities)for(const offset of [.13,.37,.71])for(const power of [1,2,3,4]){
  const a=92+offset*12,e=`(x-${a})^${power}=0`;
  const r=sampleImplicitPlot(parseImplicit(e,{},true),identity,identity,192,192,{quality});
  assert.ok(r.segments.length&&!r.limited);assert.ok(r.segments.flat().every(p=>Math.abs(p[0]-a)<1e-7));
  assert.equal(parseImplicit(e)(a+2,0),2**power);
 }
 for(const power of [2,4]){
  const f=parseImplicit(`(x-93.3)^${power}+0.000000000001=0`,{},true);
  assert.equal(sampleImplicitPlot(f,identity,identity,192,192).segments.length,0);
 }
});
test('nonuniform explicit probes preserve sampled oscillations and narrow smooth peaks',()=>{
 for(const quality of qualities)for(const phase of [0,.25,.5,.75])for(const period of [1,2,4,8,16,32]){
  const r=sampleExplicitPlot(x=>100+30*Math.sin(2*Math.PI*(x+phase*period)/period),identity,identity,192,200,{quality});
  const ys=r.segments.flat().map(p=>p[1]);assert.ok(ys.length&&!r.limited&&Math.max(...ys)-Math.min(...ys)>=48);
 }
 for(const quality of qualities)for(const center of [96.13,96.37,96.71,97.19])for(const sigma of [.1,.25,.5,1,2,4]){
  const r=sampleExplicitPlot(x=>100-60*Math.exp(-(((x-center)/sigma)**2)),identity,identity,192,200,{quality});
  const ys=r.segments.flat().map(p=>p[1]);assert.ok(ys.length&&!r.limited&&100-Math.min(...ys)>=48);
 }
});
test('render-time region predicate rejects crossing vector shafts',()=>{
 for(const density of [3,5,12,24,40])for(const radius of [.01,.03,.05])for(const axis of ['x','y']){
  const r=sampleVectorField(()=>axis==='x'?[1,0]:[0,1],{xMin:-1,xMax:1,yMin:-1,yMax:1},{density,normalized:true});
  const c=compileRegionCondition(`abs(${axis})>${radius}`,2),k=axis==='x'?0:1;
  const visible=r.arrows.filter(v=>segmentInRegion(c,v.start,v.end));
  assert.ok(visible.length);assert.ok(visible.every(v=>!(Math.min(v.start[k],v.end[k])<-radius&&Math.max(v.start[k],v.end[k])>radius)));
 }
});
test('raster width-based resolution and explicit budget rejection remain compatible',()=>{
 for(const ratio of [1,10,100,1000,1e6])for(const resolution of [32,128,256])for(const mode of ['scalar','complex']){
  const fn=mode==='scalar'?r=>sampleImplicitColors(()=>1,r,{resolution,maxEvaluations:80000}):r=>sampleDomainColors(()=>[1,0],r,{resolution,maxEvaluations:80000});
  for(const region of [{xMin:0,xMax:1,yMin:0,yMax:ratio},{xMin:0,xMax:ratio,yMin:0,yMax:1}]){
   const height=Math.max(16,Math.min(1536,Math.round(resolution*(region.yMax-region.yMin)/(region.xMax-region.xMin))));
   const r=fn(region);assert.equal(r.limited,resolution*height>80000);
   if(!r.limited){assert.equal(r.width,resolution);assert.equal(r.height,height);assert.ok(r.evaluations<=80000);}
  }
 }
});
