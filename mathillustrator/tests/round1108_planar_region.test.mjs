import test from 'node:test';
import assert from 'node:assert/strict';
import {restrictPlanarSegments,compileRegionCondition} from '../src/region_condition.mjs';
import {newDoc,append,validateDoc} from '../src/model.mjs';
import {plotArtifactKey} from '../src/plot_cache.mjs';
import {plotState} from '../src/plot_capabilities.mjs';
const bounds={xMin:-1,xMax:1,yMin:-1,yMax:1};
test('sampled curve restrictions split excluded intervals and preserve unbounded paths',()=>{
 const paths=[[[-2,0],[2,0]]],identity=(x,y)=>[x,y];
 assert.equal(restrictPlanarSegments(paths,identity),paths);
 const result=restrictPlanarSegments(paths,identity,bounds,compileRegionCondition('x^2>0.1',2));
 assert.equal(result.length,2);assert.ok(result.flat().every(([x])=>Math.abs(x)<=1&&x*x>0.1));
});
test('all planar curve modes validate restrictions independent of color range',()=>{
 for(const spec of [{type:'function',expr:'x'},{type:'parametric',xExpr:'t',yExpr:'t',parameter:'t',tMin:0,tMax:1},{type:'implicit',expr:'x-y'}]){
 const d=newDoc(),o=append(d,{...spec,region:bounds,regionCondition:'x>0'});validateDoc(d);assert.equal(plotState(o).regionEnabled,true);o.regionCondition='x>=0';assert.throws(()=>validateDoc(d));}
});
test('curve cache distinguishes region and condition edits',()=>{
 const o={type:'function',expr:'x'},key=p=>plotArtifactKey(p,{}, {},{},{},0);
 assert.notEqual(key(o),key({...o,region:bounds}));assert.notEqual(key(o),key({...o,regionCondition:'x>0'}));
});
