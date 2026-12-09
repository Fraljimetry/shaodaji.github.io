import test from 'node:test';
import assert from 'node:assert/strict';
import {validateGeometry3D,resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {validSpatialConstraint} from '../src/geometry3d_constraints.mjs';
const p=(id,xyz)=>({id,type:'point',xyz});
const o=(id,type,...refs)=>({id,type,refs});
const fixture=()=>[p('a',[0,0,0]),p('b',[2,0,0]),p('c',[0,2,0]),p('d',[0,0,2]),o('plane','plane','a','b','c'),o('sphere','sphere','a','b'),o('ring','planeSphereCircle','plane','sphere'),{...o('q','pointOnObject','ring'),parameters:[0]},o('v','arrow','a','d'),o('t','translatedPoint','q','v'),o('m','distanceMeasurement','q','t')];
test('constraint parameter arrays must be dense and finite',()=>{
 for(const [type,n] of [['line',1],['circle',1],['plane',2],['sphere',3]]){
  assert.equal(validSpatialConstraint(type,Array(n)),false,type);
 }
 const f=fixture();f.find(x=>x.id==='q').parameters=Array(1);
 assert.throws(()=>validateGeometry3D(f),/constraint/);
});
test('mixed chain recovers after parent degeneracy and survives reversed JSON roundtrip',()=>{
 const f=fixture(),r=resolveGeometry3D(f);assert.equal(r.get('m').value,2);
 assert.deepEqual(resolveGeometry3D(JSON.parse(JSON.stringify(f)).reverse()),r);
 f.find(x=>x.id==='b').xyz=[0,0,0];const bad=resolveGeometry3D(f);
 for(const id of ['plane','sphere','ring','q','t','m'])assert.equal(bad.get(id),null,id);
 f.find(x=>x.id==='b').xyz=[2,0,0];assert.deepEqual(resolveGeometry3D(f),r);
});
test('mixed graph rejects cycles, missing parents and incompatible parent types',()=>{
 const f=fixture();assert.throws(()=>validateGeometry3D(f.filter(x=>x.id!=='ring')),/Missing/);
 f.find(x=>x.id==='q').refs=['m'];assert.throws(()=>validateGeometry3D(f),/Cyclic/);
 f.find(x=>x.id==='q').refs=['a'];assert.throws(()=>validateGeometry3D(f),/constraint/);
});
