import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,append,createResolver,validateDoc,addPoint} from '../src/model.mjs';
import {generalCrossings} from '../src/geometry_round50.mjs';
import {submit2DAlgebra} from '../src/construction_expression.mjs';
const bounds={xMin:-3,xMax:3,yMin:-3,yMax:3};
test('restricted analytic intersection branches stay stable and recover',()=>{
 const d=newDoc(), c=append(d,{type:'implicit',expr:'x^2+y^2=4',region:bounds,name:'c'}), l=append(d,{type:'function',expr:'0',name:'l'});
 const a=append(d,{type:'circleIntersection',refs:[l.id,c.id],branch:-1}),b=append(d,{type:'circleIntersection',refs:[l.id,c.id],branch:1});
 const g=append(d,{type:'generalIntersection',refs:[l.id,c.id],rootIndex:1});
 const mid=append(d,{type:'midpoint',refs:[a.id,b.id]});
 assert.deepEqual(createResolver(d).at(a.id),[-2,0]);
 c.regionCondition='x>0';validateDoc(d);let r=createResolver(d);
 assert.equal(r.at(a.id),null);assert.deepEqual(r.at(b.id),[2,0]);assert.deepEqual(r.at(g.id),[2,0]);assert.equal(r.at(mid.id),null);
 assert.deepEqual(generalCrossings(l,c,r),[[2,0]]);assert.deepEqual(generalCrossings(l,c,r,160,{preserveBranches:true}),[null,[2,0]]);
 assert.throws(()=>submit2DAlgebra(d,'Q = GeneralIntersection(l,c,rootIndex=0)'));
 const q=submit2DAlgebra(d,'Q = GeneralIntersection(l,c,rootIndex=1)');assert.deepEqual(createResolver(d).at(q.id),[2,0]);
 c.regionCondition='x<0';validateDoc(d);r=createResolver(d);assert.equal(r.at(b.id),null);assert.equal(r.at(g.id),null);assert.deepEqual(r.at(a.id),[-2,0]);
 delete c.regionCondition;validateDoc(d);assert.deepEqual(createResolver(d).at(mid.id),[0,0]);
});
test('bounds and strict conditions constrain points on recognized plot lines',()=>{
 const d=newDoc(),l=append(d,{type:'function',expr:'x',name:'l'});
 const p=append(d,{type:'pointOnObject',refs:[l.id],parameter:0.5,distance:2});
 assert.ok(createResolver(d).at(p.id));l.region={...bounds,xMax:1};validateDoc(d);assert.equal(createResolver(d).at(p.id),null);
 assert.throws(()=>validateDoc(d,{requireDefined:[p.id]}));l.region.xMax=2;assert.ok(createResolver(d).at(p.id));
 l.regionCondition='y<0';assert.equal(createResolver(d).at(p.id),null);
 delete l.regionCondition;assert.ok(createResolver(d).at(p.id));
});
