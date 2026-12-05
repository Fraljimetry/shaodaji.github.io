import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const [baseline,candidate]=process.argv.slice(2);
if(!baseline||!candidate)throw Error('Usage: node benchmark_round454_raster.mjs <baseline project directory> <candidate project directory>');
const a=await import(pathToFileURL(resolve(baseline,'src/plot_modes.mjs')).href);
const b=await import(pathToFileURL(resolve(candidate,'src/plot_modes.mjs')).href);
import assert from 'node:assert/strict';
const region={xMin:-2,xMax:2,yMin:-2,yMax:2},median=x=>x.sort((a,b)=>a-b)[Math.floor(x.length/2)];let count=0;
for(const [method,modes,fn] of [['sampleImplicitColors',a.IMPLICIT_COLOR_MODES,(x,y)=>x*x-y*y],['sampleDomainColors',a.DOMAIN_COLOR_MODES,(x,y)=>[x*x-y*y+1,2*x*y]]]){
for(const mode of modes){const opts={resolution:256,mode};const run=m=>m[method](fn,region,opts);for(const resolution of [32,128,256])for(const f of [fn,(x,y)=>x<0?fn(x,y):NaN,(x,y)=>{if(x<0)throw Error('undefined');return fn(x,y)}]){assert.deepEqual(a[method](f,region,{...opts,resolution}),b[method](f,region,{...opts,resolution}));count++}for(let i=0;i<5;i++){run(a);run(b)}let t=[[],[]];for(let i=0;i<15;i++)for(const j of i%2?[1,0]:[0,1]){let start=performance.now();run([a,b][j]);t[j].push(performance.now()-start)}console.log(method,mode,median(t[0]).toFixed(2),median(t[1]).toFixed(2));}}
console.log('exact raster comparisons',count);
