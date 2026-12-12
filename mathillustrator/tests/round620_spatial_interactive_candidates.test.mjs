import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialRelationCandidates,resolveGeometry3D} from '../src/geometry3d_model.mjs';
const objects=[{id:'a',type:'point',xyz:[0,0,0]},{id:'b',type:'point',xyz:[2,0,0]},{id:'c',type:'point',xyz:[0,2,0]},{id:'v',type:'arrow',refs:['a','b']},{id:'plane',type:'plane',refs:['a','b','c']}];
test('interactive measurement candidates require all distinct eligible references',()=>{
 assert.deepEqual(spatialRelationCandidates(objects,'angleMeasurement',['a','b']),[]);
 const [vectorDistance]=spatialRelationCandidates(objects,'distanceMeasurement',['c','v']);
 assert.ok(vectorDistance);assert.equal(resolveGeometry3D([...objects,vectorDistance]).get(vectorDistance.id).value,2);
 assert.deepEqual(spatialRelationCandidates(objects,'distanceMeasurement',['v','v']),[]);
 assert.deepEqual(spatialRelationCandidates(objects,'distanceMeasurement',['a','a']),[]);
 for(const [type,refs,value] of [['distanceMeasurement',['a','b'],2],['angleMeasurement',['b','a','c'],Math.PI/2]]){
  const result=spatialRelationCandidates(objects,type,refs);assert.equal(result.length,1);assert.equal(resolveGeometry3D([...objects,...result]).get(result[0].id).value,value);
 }
});
test('interactive transformation candidates validate and retain parameters',()=>{
 assert.deepEqual(spatialRelationCandidates(objects,'rotatedPoint',['c','v']),[]);
 for(const [type,refs,param,xyz] of [['translatedPoint',['c','v'],undefined,[2,2,0]],['reflectedPoint',['c','plane'],undefined,[0,2,0]],['rotatedPoint',['c','v'],Math.PI/2,[0,0,2]],['dilatedPoint',['c','a'],-2,[0,-4,0]]]){
  const result=spatialRelationCandidates(objects,type,refs,param);assert.equal(result.length,1);assert.equal(result[0].transformParameter,param);
  assert.ok(resolveGeometry3D([...objects,...result]).get(result[0].id).xyz.every((v,i)=>Math.abs(v-xyz[i])<1e-9));
 }
});
