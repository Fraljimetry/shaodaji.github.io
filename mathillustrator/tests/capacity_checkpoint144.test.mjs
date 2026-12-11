import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,append,command,validateDoc,createResolver} from '../src/model.mjs';
import {createSpatialResolutionCache,resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {translated} from '../src/i18n.mjs';
const makeDoc=n=>{const d=newDoc();for(const expr of ['A=(0,0)','B=(1,1)','C=(0,1)'])command(d,expr);const template=d.objects[0];for(let i=4;i<=n;i++)d.objects.push({...structuredClone(template),id:`o${i}`,name:`p${i}`,xy:[i%100,Math.floor(i/100)]});d.nextId=n+1;return d;};
test('planar capacity rejects append and multi-object commands before mutation',()=>{
 const d=makeDoc(9998),before=structuredClone(d);
 for(const cmd of ['Triangle(A,B,C)','Rectangle(A,B)','Parallelogram(A,B,C)','RegularPolygon(A,B,6)']){assert.throws(()=>command(d,cmd),/capacity/);assert.deepEqual(d,before,cmd);}
 command(d,'D=(2,0)');command(d,'E=(3,0)');assert.equal(d.objects.length,10000);validateDoc(d);
 const full=structuredClone(d);assert.throws(()=>append(d,{type:'point',xy:[0,0]}),/capacity/);assert.deepEqual(d,full);
 assert.notEqual(translated('Object capacity exceeded.','zh'),'Object capacity exceeded.');
});
test('polygon and independent sides can exactly fill the planar capacity',()=>{
 const d=makeDoc(9996);const poly=command(d,'Triangle(A,B,C)');assert.equal(d.objects.length,10000);assert.equal(d.objects.filter(o=>o.edgeOf===poly.id).length,3);validateDoc(d);const r=createResolver(d);assert.deepEqual(r.at('o1'),[0,0]);
});
test('maximum spatial mixed scene remains correct with twenty independent slider values',()=>{
 const objects=[];for(let i=0;i<250;i++){const a=`a${i}`,b=`b${i}`,k=`k${i%20}`;objects.push({id:a,type:'point',xyzExpr:[k,'0','0']},{id:b,type:'point',xyz:[2,2,0]},{id:`m${i}`,type:'midpoint',refs:[a,b]},{id:`s${i}`,type:'segment',refs:[a,b]});}
 const cache=createSpatialResolutionCache();for(let t=0;t<5;t++){const values=Object.fromEntries(Array.from({length:20},(_,i)=>[`k${i}`,i+t]));const r=cache(objects,values);assert.equal(r.size,1000);assert.deepEqual(r,resolveGeometry3D(objects,values));for(let i=0;i<250;i++){assert.deepEqual(r.get(`a${i}`).xyz,[i%20+t,0,0]);assert.deepEqual(r.get(`m${i}`).xyz,[(i%20+t+2)/2,1,0]);}assert.equal(cache(objects,values),r);}
});

test('composite command reserves the existing derived-edge ID safety margin before append',()=>{
 const d=makeDoc(3);d.nextId=Number.MAX_SAFE_INTEGER-4;const before=structuredClone(d);assert.throws(()=>command(d,'Triangle(A,B,C)'),/capacity/);assert.deepEqual(d,before);
});
