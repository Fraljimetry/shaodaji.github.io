import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,append,createResolver,validateDoc} from '../src/model.mjs';
import {submit2DAlgebra} from '../src/construction_expression.mjs';
import {planarPlotPoint} from '../src/plot_geometry.mjs';
test('intrinsic function point keeps x through parent edit and JSON reload',()=>{
 const d=newDoc(),f=append(d,{type:'function',name:'f',expr:'x^2'});
 const p=submit2DAlgebra(d,'P = PointOnObject(f,parameter=-2,constraintMode="plotParameter")');
 assert.deepEqual(createResolver(d).at(p.id),[-2,4]);
 f.expr='x^3';assert.deepEqual(createResolver(d).at(p.id),[-2,-8]);
 const saved=validateDoc(JSON.parse(JSON.stringify(d)));assert.deepEqual(createResolver(saved).at(p.id),[-2,-8]);
 f.regionCondition='x>0';assert.equal(createResolver(d).at(p.id),null);validateDoc(d);
 delete f.regionCondition;assert.deepEqual(createResolver(d).at(p.id),[-2,-8]);
});
test('intrinsic parametric evaluation is independent of derivative and respects bounds',()=>{
 const f={type:'parametric',parameter:'t',xExpr:'k*t^2',yExpr:'t^3',tMin:-2,tMax:2};
 assert.deepEqual(planarPlotPoint(f,0,{k:2}),[0,0]);assert.deepEqual(planarPlotPoint(f,-2,{k:2}),[8,-8]);assert.equal(planarPlotPoint(f,3,{k:2}),null);
 const d=newDoc(),c=append(d,{...f,xExpr:'t^2',name:'c'});
 const p=submit2DAlgebra(d,'P = PointOnObject(c,parameter=-1.5,constraintMode="plotParameter")');assert.deepEqual(createResolver(d).at(p.id),[2.25,-3.375]);
 assert.throws(()=>submit2DAlgebra(d,'Q = PointOnObject(c,parameter=3,constraintMode="plotParameter")'));
});
test('legacy normalized line position is unchanged',()=>{
 const d=newDoc(),f=append(d,{type:'function',name:'f',expr:'x'}),p=append(d,{type:'pointOnObject',refs:[f.id],parameter:0.5,distance:2});
 assert.ok(createResolver(d).at(p.id).every(v=>Math.abs(v-Math.sqrt(2))<1e-14));
 p.parameter=2;assert.throws(()=>validateDoc(d));
});

import {pickPlanarPlotParameter} from '../src/plot_geometry.mjs';
test('world-space parameter picking for function, parametric and polar curves',()=>{
 const f={type:'function',expr:'x^2',regionCondition:'x>0'};
 assert.equal(pickPlanarPlotParameter(f,[2,3]),2);
 assert.equal(pickPlanarPlotParameter(f,[-2,4]),null);
 const c={type:'parametric',parameter:'t',xExpr:'t',yExpr:'t^2',tMin:-2,tMax:2};
 assert.ok(Math.abs(pickPlanarPlotParameter(c,[.73,.73**2])-.73)<1e-7);
 const p={type:'parametric',polar:true,rExpr:'2',tMin:0,tMax:Math.PI*2};
 assert.ok(Math.abs(pickPlanarPlotParameter(p,[0,2])-Math.PI/2)<1e-7);
 assert.equal(pickPlanarPlotParameter({...c,regionCondition:'x>3'},[0,0]),null);
});
