import test from 'node:test';
import assert from 'node:assert/strict';
import {createResolver,newDoc,validateDoc,pointRole} from '../src/model.mjs';
import {createSpatialResolutionCache,resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {createDependencyGraph} from '../src/dependency_graph.mjs';
import {stableDepthSortSteps} from '../src/plot3d.mjs';
const style={stroke:'#000000',fill:'#000000',width:2,opacity:1,pointSize:5};
test('6000 transformed images preserve point roles and recompute after anchor edit',()=>{
 const d=newDoc();const add=(type,data)=>{const id=`o${d.nextId++}`;d.objects.push({id,name:id,type,hidden:false,locked:false,style:{...style},...data});return id;};
 const a=add('point',{xy:[1,2]}),c=add('point',{xy:[0,0]});let last=a;
 for(let i=0;i<6000;i++)last=add('transformCopy',{refs:[last,c],transform:'rotate',amount:0});
 validateDoc(d);let r=createResolver(d);assert.deepEqual(r.at(last),[1,2]);assert.equal(pointRole(r.object(last),r.object),true);
 assert.equal(createDependencyGraph(d.objects).descendants([a]).size,6001);
 d.objects[0].xy=[3,4];r=createResolver(d);assert.deepEqual(r.at(last),[3,4]);
 const line=add('segment',{refs:[a,c]});const image=add('transformCopy',{refs:[line,c],transform:'rotate',amount:0});r=createResolver(d);assert.equal(r.at(image),null);assert.ok(r.line(image));
});
test('1000 spatial objects: shared dependencies and related/unrelated slider edits',()=>{
 const objects=[{id:'a',type:'point',xyzExpr:['k','0','0']},{id:'b',type:'point',xyz:[2,0,0]}];
 for(let i=0;i<998;i++)objects.push({id:`m${i}`,type:'midpoint',refs:[i?`m${i-1}`:'a','b']});
 const cache=createSpatialResolutionCache();const first=cache(objects,{k:0,u:1});assert.equal(first.size,1000);assert.equal(cache(objects,{k:0,u:2}),first);
 const second=cache(objects,{k:4,u:2});assert.notEqual(second,first);assert.deepEqual(second,resolveGeometry3D(objects,{k:4,u:2}));assert.deepEqual(second.get('m0').xyz,[3,0,0]);
 assert.deepEqual(cache(objects,{k:0,u:2}),first);
});
test('single bounded sorting run is stable, yields once and returns original array',()=>{
 const values=Array.from({length:4096},(_,id)=>({id,depth:id%13})),expected=[...values].sort((a,b)=>a.depth-b.depth);const task=stableDepthSortSteps(values);assert.equal(task.next().done,false);assert.deepEqual(values,expected);const end=task.next();assert.equal(end.done,true);assert.equal(end.value,values);
});
