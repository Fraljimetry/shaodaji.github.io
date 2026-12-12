import test from 'node:test';
import assert from 'node:assert/strict';
import {recognizedPlotGeometry,planarPlotPoint} from '../src/plot_geometry.mjs';
const base={type:'parametric',parameter:'t',tMin:0,tMax:2};
test('slider x must not be mistaken for the parametric coordinate',()=>{
 const p={...base,xExpr:'x',yExpr:'t'};
 assert.deepEqual(planarPlotPoint(p,1,{x:5}),[5,1]);
 assert.equal(recognizedPlotGeometry(p),null);
});
test('implicit products and legacy paired parameters recognize the actual affine carrier',()=>{
 for(const p of [{...base,xExpr:'2t+1',yExpr:'3t'},{...base,parameter:undefined,xExpr:'2u+1',yExpr:'3v'}]){
  const carrier=recognizedPlotGeometry(p);assert.equal(carrier.kind,'line');
  assert.deepEqual(carrier.a,planarPlotPoint(p,0));
  const end=carrier.a.map((v,i)=>v+carrier.length*carrier.d[i]);
  assert.ok(end.every((v,i)=>Math.abs(v-planarPlotPoint(p,2)[i])<1e-12));
 }
});
test('unknown parameters and slider-dependent carriers remain conservative',()=>{
 for(const xExpr of ['y','x-x+t','u','a*t'])assert.equal(recognizedPlotGeometry({...base,xExpr,yExpr:'t'}),null);
});
