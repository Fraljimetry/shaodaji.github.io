import test from 'node:test';
import assert from 'node:assert/strict';
import {restrictPlanarSegments,planarPlotAdmits} from '../src/region_condition.mjs';
import {plotArtifactKey} from '../src/plot_cache.mjs';
test('cleared bounds do not subdivide unrestricted paths',()=>{
 const paths=[[[0,0],[2,2]]];
 assert.equal(restrictPlanarSegments(paths,(x,y)=>[x,y],{}),paths);
});
test('geometry admission honors individual bounds and permits remote unrestricted coordinates',()=>{
 for(const type of ['function','parametric','implicit']){
  const plot={type,region:{xMin:2,yMax:3}};
  assert.equal(planarPlotAdmits(plot,[1,0]),false);
  assert.equal(planarPlotAdmits(plot,[2,3]),true);
  assert.equal(planarPlotAdmits(plot,[1e8,-1e8]),true);
  assert.equal(planarPlotAdmits(plot,[2,4]),false);
 }
});
test('equivalent unrestricted regions share cache identity and partial rasters respond to view changes',()=>{
 const key=(p,cx=0)=>plotArtifactKey(p,{}, {},{cx,cy:0,scale:48},{w:800,h:600},10000);
 for(const p of [{type:'function',expr:'x'},{type:'domainColoring',expr:'z'},{type:'implicit',expr:'x+y',colorRange:true}]){
  assert.equal(key(p),key({...p,region:{}}));
  const partial={...p,region:{xMin:0}};
  assert.notEqual(key(partial),key(partial,1));
  assert.notEqual(key(p),key(partial));
  assert.equal(key({...p,region:{xMin:0,yMax:3}}),key({...p,region:{yMax:3,xMin:0}}));
 }
});
