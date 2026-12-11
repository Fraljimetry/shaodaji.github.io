import test from 'node:test';
import assert from 'node:assert/strict';
import {sampleParametricPlot} from '../src/plot_modes.mjs';
for (const quality of ['fast','balanced','detailed']) {
 test(`parametric undefined prefix preserves later visible branch: ${quality}`,()=>{
  const r=sampleParametricPlot(t=>t<0?[NaN,NaN]:[100*t,100*t*t],-10,1,p=>p,{quality,maxEvaluations:5000});
  assert.equal(r.limited,false);
  assert.ok(r.segments.length>0);
  assert.deepEqual(r.segments.at(-1).at(-1),[100,100]);
  assert.ok(r.segments.flat().every(p=>p.every(Number.isFinite)&&p[0]>=0));
 });
}
test('fully undefined parametric range is bounded without false geometry',()=>{
 const r=sampleParametricPlot(()=>[NaN,NaN],-10,10,p=>p,{quality:'detailed',maxEvaluations:2000});
 assert.equal(r.limited,false);assert.equal(r.segments.length,0);assert.equal(r.evaluations,1701);
});
