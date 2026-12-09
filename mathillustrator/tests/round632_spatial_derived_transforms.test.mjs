import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveGeometry3D,spatialRelationCandidates} from '../src/geometry3d_model.mjs';
const p=(id,xyz)=>({id,type:'point',xyz});
const o=(id,type,refs)=>({id,type,refs});
const fixture=()=>[p('a',[0,0,0]),p('b',[2,0,0]),p('c',[0,2,0]),p('d',[0,0,2]),o('axis','line',['a','d']),o('v','arrow',['a','d']),o('plane','plane',['a','b','c']),o('sphere','sphere',['a','b']),o('l','parallelThrough',['c','axis']),o('ring','planeSphereCircle',['plane','sphere'])];
const near=(a,b)=>assert.ok(Math.hypot(...a.map((v,i)=>v-b[i]))<1e-9);
test('derived infinite lines and section circles transform without auxiliary vertices',()=>{
 for(const id of ['l','ring'])for(const [mode,parent,k] of [['translatedPoint','v',undefined],['rotatedPoint','axis',Math.PI/2],['reflectedPoint','plane',undefined],['dilatedPoint','a',-2]]){
  const f=fixture(),[t]=spatialRelationCandidates(f,mode,[id,parent],k);assert.ok(t,`${id} ${mode}`);assert.equal(t.type,f.find(o=>o.id===id).type);
  const r=resolveGeometry3D(JSON.parse(JSON.stringify([...f,t]))),s=r.get(t.id);assert.ok(s);
  if(id==='l'){assert.equal(s.domain,'infinite');assert.equal(s.length,undefined);near(s.a,mode==='translatedPoint'?[0,2,2]:mode==='rotatedPoint'?[-2,0,0]:mode==='reflectedPoint'?[0,2,0]:[0,-4,0]);}
  else {near(s.center,mode==='translatedPoint'?[0,0,2]:[0,0,0]);assert.equal(s.radius,mode==='dilatedPoint'?4:2);}
 }
});
test('chained derived transformations retain constraints and recover',()=>{
 const f=fixture(),[t]=spatialRelationCandidates(f,'dilatedPoint',['ring','a'],2);f.push(t);
 const [u]=spatialRelationCandidates(f,'translatedPoint',[t.id,'v']);f.push(u,{id:'q',type:'pointOnObject',refs:[u.id],parameters:[0]});
 let r=resolveGeometry3D(f);assert.ok(r.get('q'));assert.equal(r.get(u.id).radius,4);
 t.transformParameter=0;r=resolveGeometry3D(f);assert.equal(r.get('q'),null);
 t.transformParameter=3;r=resolveGeometry3D(f);assert.equal(r.get(u.id).radius,6);assert.ok(r.get('q'));
});
test('900-object dependency chain remains finite and updates without stale results',()=>{
 const f=fixture();let prev='l';
 for(let i=0;i<890;i++){const id=`chain${i}`;f.push({id,type:'parallelThrough',transform:'translatedPoint',refs:[prev,'v']});prev=id;}
 assert.equal(f.length,900);
 let r=resolveGeometry3D(f);near(r.get(prev).a,[0,2,1780]);
 f.find(o=>o.id==='d').xyz=[0,0,3];r=resolveGeometry3D(f);near(r.get(prev).a,[0,2,2670]);
 f.find(o=>o.id==='d').xyz=[0,0,0];assert.equal(resolveGeometry3D(f).get(prev),null);
 f.find(o=>o.id==='d').xyz=[0,0,2];near(resolveGeometry3D(f).get(prev).a,[0,2,1780]);
});
