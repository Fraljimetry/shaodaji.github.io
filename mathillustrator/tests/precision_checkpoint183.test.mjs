import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialTransformPoint,spatialTransformDerivedShape} from '../src/geometry3d_transforms.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {transformPoint} from '../src/geometry_round50.mjs';
import {spatialAngle} from '../src/geometry3d_measurements.mjs';
import {measureGeometry} from '../src/geometry_measurements.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<=8*Number.EPSILON*Math.abs(b),`${a} != ${b}`);
test('translation by a vector based far from the source preserves orthogonal microscopic coordinates',()=>{
 for(const k of [1e-300,1e-150,1e-9,1e-8]){
  const p=[k,-k,2*k],v={a:[1e8,-1e8,1e8],b:[1e8,-1e8,1e8+1]};
  assert.deepEqual(spatialTransformPoint('translatedPoint',p,v).xyz,[k,-k,1+2*k]);
  assert.deepEqual(transformPoint(p.slice(0,2),'translate',v.a.slice(0,2),0,v.b.slice(0,2)),p.slice(0,2));
  const line=spatialTransformDerivedShape('translatedPoint',{a:p,d:[0,0,1]},v);
  assert.deepEqual(line.a,[k,-k,1+2*k]);assert.deepEqual(line.d,[0,0,1]);
 }
});
test('translation remains precise through dynamic model resolution and reload',()=>{
 const objects=[{id:'a',type:'point',xyz:[1e8,-1e8,1e8]},{id:'b',type:'point',xyz:[1e8,-1e8,1e8+1]},{id:'p',type:'point',xyz:[1e-20,-1e-20,0]},{id:'v',type:'arrow',refs:['a','b']},{id:'t',type:'translatedPoint',refs:['p','v']}];
 const get=()=>resolveGeometry3D(JSON.parse(JSON.stringify(objects)).reverse()).get('t').xyz;
 assert.deepEqual(get(),[1e-20,-1e-20,1]);objects[1].xyz[2]+=1;assert.deepEqual(get(),[1e-20,-1e-20,2]);
});
for(const k of [1e-300,1e-150,1e-9,1,1e8])test(`planar and spatial independent angle precision at ${k}`,()=>{
 for(const t of [1e-8,0.1,Math.PI/4,Math.PI/2,Math.PI-0.1]){
  const p=[[k,0],[0,0],[k*Math.cos(t),k*Math.sin(t)]];
  near(measureGeometry({type:'angle'},{points:()=>p}).value,t*180/Math.PI);
  near(spatialAngle(...p.map(v=>[...v,0])),t);
 }
});
