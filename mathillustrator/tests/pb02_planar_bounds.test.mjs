import test from 'node:test';
import assert from 'node:assert/strict';
import {validatePlanarBounds,validatePlotRegion,resolvePlanarSamplingRegion} from '../src/plot_modes.mjs';
const window={xMin:-10,xMax:10,yMin:-5,yMax:5};
test('all sixteen combinations of independently optional finite bounds',()=>{
 const values={xMin:-2,xMax:3,yMin:-1,yMax:4},keys=Object.keys(values);
 for(let mask=0;mask<16;mask++){
  const b=Object.fromEntries(keys.filter((_,i)=>mask&(1<<i)).map(k=>[k,values[k]]));
  assert.equal(validatePlanarBounds(b),b);
  assert.deepEqual(resolvePlanarSamplingRegion(b,window),{...window,...b});
  assert.deepEqual(JSON.parse(JSON.stringify(b)),b);
 }
 assert.deepEqual(resolvePlanarSamplingRegion(undefined,window),window);
});
test('rejects invalid values and reversed or degenerate intervals',()=>{
 for(const b of [null,[],1,{xMin:null},{xMax:Infinity},{yMin:NaN},{yMax:'2'},{xMin:1000001},{xMin:2,xMax:2},{yMin:2,yMax:1}])assert.throws(()=>validatePlanarBounds(b));
});
test('offscreen bounds produce no sampling area; stored bounds remain unchanged',()=>{
 const b={xMin:20};assert.equal(resolvePlanarSamplingRegion(b,window),null);
 assert.deepEqual(resolvePlanarSamplingRegion(b,{...window,xMin:15,xMax:30}),{...window,xMin:20,xMax:30});
 assert.deepEqual(b,{xMin:20});
});
test('finite sampler contract remains strict',()=>{
 for(const b of [undefined,{}, {xMin:0},{...window,xMax:Infinity}])assert.throws(()=>validatePlotRegion(b));
 assert.equal(validatePlotRegion(window),window);
});
