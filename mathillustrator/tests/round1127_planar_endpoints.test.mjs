import test from 'node:test';
import assert from 'node:assert/strict';
import {planarPlotPoint,planarPlotDifferential,pickPlanarPlotParameter} from '../src/plot_geometry.mjs';
const curve={type:'parametric',parameter:'t',xExpr:'t',yExpr:'t^2',tMin:0,tMax:1};
test('legacy endpoints included, explicit open endpoints excluded without epsilon erosion',()=>{
 assert.deepEqual(planarPlotPoint(curve,0),[0,0]);
 assert.deepEqual(planarPlotPoint(curve,1),[1,1]);
 const p={...curve,startOpen:true,endOpen:true};
 for(const t of [0,1]){assert.equal(planarPlotPoint(p,t),null);assert.equal(planarPlotDifferential(p,t),null);}
 assert.ok(planarPlotPoint(p,Number.EPSILON));
 assert.ok(planarPlotPoint(p,1-Number.EPSILON));
 assert.ok(planarPlotDifferential(p,.5));
 for(const world of [[0,0],[1,1]]){const t=pickPlanarPlotParameter(p,world);assert.ok(t>0&&t<1);}
});
test('asymmetric endpoint inclusion also works for polar curves',()=>{
 const p={...curve,polar:true,rExpr:'2',startOpen:true};
 assert.equal(planarPlotPoint(p,0),null);assert.ok(planarPlotPoint(p,1));assert.ok(planarPlotDifferential(p,1));
 assert.ok(pickPlanarPlotParameter(p,[2,0])>0);
});

import {newDoc,append,validateDoc} from '../src/model.mjs';
import {recognizedPlotGeometry} from '../src/plot_geometry.mjs';
test('endpoint flags survive project validation and reject wrong types',()=>{
 const d=newDoc();const p=append(d,{...curve,startOpen:true,endOpen:false});
 const saved=validateDoc(JSON.parse(JSON.stringify(d)));
 assert.equal(saved.objects.find(o=>o.id===p.id).startOpen,true);
 p.startOpen='true';assert.throws(()=>validateDoc(d),/endpoint flag/);
 const d2=newDoc();append(d2,{type:'function',expr:'x',startOpen:true});assert.throws(()=>validateDoc(d2),/endpoint flag/);
});
test('open curves retain analytic carriers with separate endpoint admission',()=>{
 const c={...curve,xExpr:'cos(t)',yExpr:'sin(t)',tMax:2*Math.PI};
 assert.equal(recognizedPlotGeometry(c).kind,'circle');
 assert.equal(recognizedPlotGeometry({...c,startOpen:true}).kind,'circle');
});

import {planarEndpointMarkers} from '../src/plot_geometry.mjs';
test('endpoint marker geometry preserves legacy display and evaluates exact parameters',()=>{
 assert.deepEqual(planarEndpointMarkers(curve),[]);
 assert.deepEqual(planarEndpointMarkers({...curve,startOpen:true}),[{point:[0,0],open:true},{point:[1,1],open:false}]);
 assert.deepEqual(planarEndpointMarkers({...curve,startOpen:true,regionCondition:'x>0'}),[{point:[1,1],open:false}]);
 const circle={...curve,xExpr:'cos(t)',yExpr:'sin(t)',tMax:2*Math.PI,startOpen:true,endOpen:false};
 assert.deepEqual(planarEndpointMarkers(circle),[{point:[1,0],open:false}]);
 assert.deepEqual(planarEndpointMarkers({...circle,endOpen:true}),[{point:[1,0],open:true}]);
});

import {createResolver} from '../src/model.mjs';
import {generalCrossings} from '../src/geometry_round50.mjs';
import {planarCarrierAdmits} from '../src/plot_geometry.mjs';
test('open full circle excludes its seam only if both endpoints are open; branches recover',()=>{
 const d=newDoc(),c=append(d,{...curve,xExpr:'cos(t)',yExpr:'sin(t)',tMax:2*Math.PI,startOpen:true,endOpen:true}),l=append(d,{type:'function',expr:'0'});
 const a=append(d,{type:'circleIntersection',refs:[l.id,c.id],branch:-1}),b=append(d,{type:'circleIntersection',refs:[l.id,c.id],branch:1});
 let r=createResolver(d);assert.deepEqual(r.at(a.id),[-1,0]);assert.equal(r.at(b.id),null);
 assert.deepEqual(generalCrossings(l,c,r,160,{preserveBranches:true}),[[-1,0],null]);
 c.endOpen=false;r=createResolver(d);assert.deepEqual(r.at(b.id),[1,0]);
 assert.ok(planarCarrierAdmits(c,[1,0]));
});
test('open linear segments retain interior intersections and reject their excluded endpoints',()=>{
 const d=newDoc(),s=append(d,{...curve,yExpr:'0',startOpen:true}), l=append(d,{type:'implicit',expr:'x=0'}), p=append(d,{type:'intersection',refs:[s.id,l.id]});
 assert.equal(createResolver(d).at(p.id),null);l.expr='x=0.5';assert.deepEqual(createResolver(d).at(p.id),[.5,0]);l.expr='x=1';assert.deepEqual(createResolver(d).at(p.id),[1,0]);s.endOpen=true;assert.equal(createResolver(d).at(p.id),null);
 const q=append(d,{type:'pointOnObject',refs:[s.id],parameter:Number.EPSILON,constraintMode:'plotParameter'});assert.deepEqual(createResolver(d).at(q.id),[Number.EPSILON,0]);
});
