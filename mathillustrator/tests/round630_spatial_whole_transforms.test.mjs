import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveGeometry3D,spatialRelationCandidates,validateGeometry3D} from '../src/geometry3d_model.mjs';
const p=(id,xyz)=>({id,type:'point',xyz});
const o=(id,type,refs)=>({id,type,refs});
const fixture=()=>[p('a',[0,0,0]),p('b',[2,0,0]),p('c',[0,2,0]),p('d',[0,0,2]),p('e',[2,2,0]),o('v','arrow',['a','d']),o('axis','line',['a','d']),o('plane','plane',['a','b','c']),o('segment','segment',['a','b']),o('ray','ray',['a','b']),o('triangle','triangle',['a','b','c']),o('polygon','polygon',['a','b','e','c']),o('circle','circle',['a','b','c']),o('sphere','sphere',['a','b'])];
const near=(a,b)=>assert.ok(Math.hypot(...a.map((v,i)=>v-b[i]))<1e-8,`${a} != ${b}`);
test('all nine fundamental shapes transform atomically with original type and no auxiliary vertices',()=>{
 for(const id of ['segment','axis','ray','v','triangle','polygon','plane','circle','sphere']){
  for(const [mode,parent,k] of [['translatedPoint','v',undefined],['rotatedPoint','axis',Math.PI/2],['reflectedPoint','plane',undefined],['dilatedPoint','a',-2]]){
   if(id===parent)continue;
   const f=fixture(),[t,...rest]=spatialRelationCandidates(f,mode,[id,parent],k);assert.ok(t,`${id} ${mode}`);assert.equal(rest.length,0);assert.equal(t.type,f.find(x=>x.id===id).type);assert.equal(t.transform,mode);
   const r=resolveGeometry3D(JSON.parse(JSON.stringify([...f,t])).reverse()),shape=r.get(t.id);assert.ok(shape);assert.equal(shape.definingPoints.length,f.find(x=>x.id===id).refs.length);
   for(const [i,ref] of f.find(x=>x.id===id).refs.entries()){
    const [x,y,z]=r.get(ref).xyz;near(shape.definingPoints[i],mode==='translatedPoint'?[x,y,z+2]:mode==='rotatedPoint'?[-y,x,z]:mode==='reflectedPoint'?[x,y,-z]:[-2*x,-2*y,-2*z]);
   }
  }
 }
});
test('shared parameter, chained transformations, constraints and recovery',()=>{
 const f=fixture(),[t]=spatialRelationCandidates(f,'dilatedPoint',['circle','a'],2);f.push(t);
 const [u]=spatialRelationCandidates(f,'translatedPoint',[t.id,'v']);f.push(u,{id:'q',type:'pointOnObject',refs:[u.id],parameters:[0]});
 let r=resolveGeometry3D(f);assert.ok(Math.abs(r.get(u.id).radius-2*Math.SQRT2)<1e-9);near(r.get('q').xyz,[2+2*Math.SQRT2,2,2]);
 t.transformParameter=3;r=resolveGeometry3D(f);assert.ok(Math.abs(r.get(u.id).radius-3*Math.SQRT2)<1e-9);
 t.transformParameter=0;r=resolveGeometry3D(f);assert.equal(r.get(t.id),null);assert.equal(r.get(u.id),null);assert.equal(r.get('q'),null);
 t.transformParameter=1;assert.ok(resolveGeometry3D(f).get('q'));
});
test('whole-object references cannot masquerade as points or form cycles',()=>{
 const f=fixture();assert.throws(()=>validateGeometry3D([...f,{id:'bad',type:'translatedPoint',refs:['segment','v']}]),/reference/);
 assert.throws(()=>validateGeometry3D([...f,{id:'bad',type:'sphere',transform:'translatedPoint',refs:['segment','v']}]),/reference/);
 assert.throws(()=>validateGeometry3D([...f,{id:'bad',type:'sphere',transform:'translatedPoint',refs:['bad','v']}]),/Cyclic/);
 assert.deepEqual(spatialRelationCandidates(f,'dilatedPoint',['sphere','a'],0),[]);
});
