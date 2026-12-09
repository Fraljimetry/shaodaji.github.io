import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveGeometry3D,validateGeometry3D} from '../src/geometry3d_model.mjs';
import {spatialTransformPoint} from '../src/geometry3d_transforms.mjs';
import {spatialObjectMeasurements} from '../src/geometry3d_measurements.mjs';
const p=(id,xyz)=>({id,type:'point',xyz});
const o=(id,type,refs,transformParameter)=>({id,type,refs,...(transformParameter===undefined?{}:{transformParameter})});
const near=(a,b)=>assert.ok(a&&Math.hypot(...a.map((v,i)=>v-b[i]))<1e-9,JSON.stringify(a));
const fixture=()=>[p('a',[0,0,0]),p('b',[0,0,2]),p('c',[1,0,0]),p('d',[0,1,0]),p('p',[1,2,3]),o('axis','line',['a','b']),o('v','arrow',['a','b']),o('plane','plane',['a','c','d']),o('t','translatedPoint',['p','v']),o('r','rotatedPoint',['p','axis'],Math.PI/2),o('f','reflectedPoint',['p','plane']),o('s','dilatedPoint',['p','a'],-2),o('dist','distanceMeasurement',['t','p']),o('ang','angleMeasurement',['c','a','d'])];
test('dynamic transforms and measurements survive JSON and reversed order',()=>{
 const f=fixture(),r=resolveGeometry3D(JSON.parse(JSON.stringify(f)).reverse());
 near(r.get('t').xyz,[1,2,5]);near(r.get('r').xyz,[-2,1,3]);near(r.get('f').xyz,[1,2,-3]);near(r.get('s').xyz,[-2,-4,-6]);
 assert.equal(r.get('dist').value,2);assert.equal(r.get('ang').value,Math.PI/2);
 assert.deepEqual(spatialObjectMeasurements('distanceMeasurement',r.get('dist')),[['Distance',2]]);
 f[1].xyz=[0,0,4];assert.equal(resolveGeometry3D(f).get('dist').value,4);
 f[1].xyz=[0,0,0];assert.equal(resolveGeometry3D(f).get('r'),null);assert.equal(resolveGeometry3D(f).get('dist'),null);
 f[1].xyz=[0,0,2];near(resolveGeometry3D(f).get('r').xyz,[-2,1,3]);
});
test('invalid parameter and references, and dependency cycles are rejected',()=>{
 const f=fixture();assert.throws(()=>validateGeometry3D([...f,o('bad','rotatedPoint',['p','axis'])]),/parameter/);
 assert.throws(()=>validateGeometry3D([...f,o('bad','translatedPoint',['p','axis'])]),/reference/);
 assert.throws(()=>validateGeometry3D([...f,o('bad','dilatedPoint',['bad','a'],2)]),/Cyclic/);
});
test('rotation preserves radius and axial component, reflection is involutive',()=>{
 const axis={a:[0,0,2],d:[0,0,1]},plane={origin:[0,0,2],normal:[0,0,1]};
 for(let i=0;i<100;i++){const a=[i/10,2,3],r=spatialTransformPoint('rotatedPoint',a,axis,i*.13).xyz;
 assert.ok(Math.abs(Math.hypot(...r.slice(0,2))-Math.hypot(...a.slice(0,2)))<1e-9);assert.equal(r[2],3);
 near(spatialTransformPoint('reflectedPoint',spatialTransformPoint('reflectedPoint',a,plane).xyz,plane).xyz,a);}
 assert.equal(spatialTransformPoint('dilatedPoint',[1,0,0],{xyz:[0,0,0]},1e10),null);
});
