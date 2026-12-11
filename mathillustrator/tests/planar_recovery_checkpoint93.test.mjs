import test from 'node:test';
import assert from 'node:assert/strict';
import {transformPoint} from '../src/geometry_round50.mjs';
import {newDoc,append,createResolver} from '../src/model.mjs';
test('microscopic inversion avoids overflowing a representable image',()=>{
 for(const [d,r] of [[1e-310,1e-155],[1e-320,1e-160],[1e-200,1e-100]]){
  const result=transformPoint([d,0],'invert',[0,0],r);
  assert.ok(result);assert.ok(Math.abs(result[0]-1)<0.001,`${d}: ${result}`);assert.equal(result[1],0);
 }
 assert.equal(transformPoint([0,0],'invert',[0,0],1),null);
});
test('fresh planar resolver propagates lost intersection through midpoint and recovers',()=>{
 const d=newDoc(),p=(x,y)=>append(d,{type:'point',xy:[x,y]});
 const o=p(0,0),radius=p(1,0),a=p(-2,0),b=p(2,0);
 const circle=append(d,{type:'circle',refs:[o.id,radius.id]});
 const line=append(d,{type:'line',refs:[a.id,b.id]});
 const x=append(d,{type:'circleIntersection',refs:[line.id,circle.id],branch:1});
 const mid=append(d,{type:'midpoint',refs:[x.id,o.id]});
 for(const y of [0,2,1,2,0]){
  a.xy=[-2,y];b.xy=[2,y];const r=createResolver(d);
  if(y>1){assert.equal(r.at(x.id),null);assert.equal(r.at(mid.id),null);}
  else {assert.deepEqual(r.at(x.id),y===0?[1,0]:[0,1]);assert.deepEqual(r.at(mid.id),y===0?[.5,0]:[0,.5]);}
 }
});
