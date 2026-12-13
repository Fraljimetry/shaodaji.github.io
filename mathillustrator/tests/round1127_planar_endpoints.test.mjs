import test from 'node:test';
import assert from 'node:assert/strict';
import {planarPlotPoint,planarPlotDifferential,pickPlanarPlotParameter,recognizedPlotGeometry} from '../src/plot_geometry.mjs';
import {newDoc,append,validateDoc,createResolver} from '../src/model.mjs';
import {generalCrossings} from '../src/geometry_round50.mjs';
const curve={type:'parametric',parameter:'t',xExpr:'t',yExpr:'t^2',tMin:0,tMax:1};
test('both bounds are included and parameters outside the interval are rejected',()=>{
 for(const t of [0,1]){assert.deepEqual(planarPlotPoint(curve,t),[t,t*t]);assert.ok(planarPlotDifferential(curve,t));assert.equal(pickPlanarPlotParameter(curve,[t,t*t]),t);}
 for(const t of [-Number.EPSILON,1+Number.EPSILON]){assert.equal(planarPlotPoint(curve,t),null);assert.equal(planarPlotDifferential(curve,t),null);}
});
test('polar curves also include both bounds',()=>{
 const p={...curve,polar:true,rExpr:'2'};assert.deepEqual(planarPlotPoint(p,0),[2,0]);assert.ok(planarPlotPoint(p,1));assert.ok(planarPlotDifferential(p,1));assert.equal(pickPlanarPlotParameter(p,[2,0]),0);
});
test('old project flags are discarded on import and do not survive serialization',()=>{
 const d=newDoc(),p=append(d,{...curve,startOpen:true,endOpen:false});const saved=validateDoc(JSON.parse(JSON.stringify(d)));const o=saved.objects.find(o=>o.id===p.id);
 assert.equal(Object.hasOwn(o,'startOpen'),false);assert.equal(Object.hasOwn(o,'endOpen'),false);assert.deepEqual(planarPlotPoint(o,0),[0,0]);
});
test('full circle retains both analytic intersection branches',()=>{
 const d=newDoc(),c=append(d,{...curve,xExpr:'cos(t)',yExpr:'sin(t)',tMax:2*Math.PI}),l=append(d,{type:'function',expr:'0'});
 assert.equal(recognizedPlotGeometry(c).kind,'circle');const a=append(d,{type:'circleIntersection',refs:[l.id,c.id],branch:-1}),b=append(d,{type:'circleIntersection',refs:[l.id,c.id],branch:1});const r=createResolver(d);assert.deepEqual(r.at(a.id),[-1,0]);assert.deepEqual(r.at(b.id),[1,0]);assert.deepEqual(generalCrossings(l,c,r,160,{preserveBranches:true}),[[-1,0],[1,0]]);
});
test('linear segments admit both endpoint intersections and constrained points',()=>{
 const d=newDoc(),s=append(d,{...curve,yExpr:'0'}),l=append(d,{type:'implicit',expr:'x=0'}),p=append(d,{type:'intersection',refs:[s.id,l.id]});
 for(const t of [0,.5,1]){l.expr='x='+t;assert.deepEqual(createResolver(d).at(p.id),[t,0]);const q=append(d,{type:'pointOnObject',refs:[s.id],parameter:t,constraintMode:'plotParameter'});assert.deepEqual(createResolver(d).at(q.id),[t,0]);}
});
