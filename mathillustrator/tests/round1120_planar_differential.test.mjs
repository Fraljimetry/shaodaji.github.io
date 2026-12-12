import test from 'node:test';
import assert from 'node:assert/strict';
import {planarPlotDifferential as diff} from '../src/plot_geometry.mjs';
const near=(a,b)=>assert.ok(Math.hypot(...a.map((v,i)=>v-b[i]))<1e-5,`${a} != ${b}`);
test('function derivative uses slider values and underlying curve at clipping boundary',()=>{
 const p={type:'function',expr:'k*x^2',regionCondition:'x>0'};
 near(diff(p,1,{k:2}).tangent,[1/Math.sqrt(17),4/Math.sqrt(17)]);
 assert.equal(diff(p,0,{k:2}),null);
 near(diff(p,1e-6,{k:2}).origin,[1e-6,2e-12]);
});
test('parametric and polar derivatives including intrinsic endpoint',()=>{
 const p={type:'parametric',parameter:'t',xExpr:'cos(t)',yExpr:'sin(t)',tMin:0,tMax:2*Math.PI};
 near(diff(p,0).tangent,[0,1]);near(diff(p,Math.PI/2).normal,[0,-1]);
 assert.equal(diff(p,-1),null);
 near(diff({...p,polar:true,rExpr:'2'},Math.PI/2).tangent,[-1,0]);
});
test('implicit gradient and off-curve rejection',()=>{
 const p={type:'implicit',expr:'x^2+y^2=4'};
 near(diff(p,[2,0]).tangent,[0,1]);assert.equal(diff(p,[1,0]),null);
 assert.equal(diff({type:'implicit',expr:'x*y=0'},[0,0]),null);
});
test('corners, stationary parameterizations and invalid expressions rejected',()=>{
 assert.equal(diff({type:'function',expr:'abs(x)'},0),null);
 assert.equal(diff({type:'function',expr:'1/x'},0),null);
 assert.equal(diff({type:'parametric',parameter:'t',xExpr:'t^2',yExpr:'t^3',tMin:-1,tMax:1},0),null);
 assert.equal(diff({type:'function',expr:'unknown(x)'},0),null);
});
