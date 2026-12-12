import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialDistance,spatialAngle,spatialObjectMeasurements,spatialInspectorMeasurements} from '../src/geometry3d_measurements.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`);
test('world distance and angle including invalid and degenerate inputs',()=>{
 near(spatialDistance([0,0,0],[1,2,2]),3);
 near(spatialAngle([1,0,0],[0,0,0],[0,0,1]),Math.PI/2);
 near(spatialAngle([1,0,0],[0,0,0],[-1,0,0]),Math.PI);
 near(spatialAngle([1,0,0],[0,0,0],[2,0,0]),0);
 assert.equal(spatialAngle([0,0,0],[0,0,0],[1,0,0]),null);
 assert.equal(spatialDistance([NaN,0,0],[0,0,0]),null);
});
test('finite lengths, polygon perimeter and area, sphere volume update with geometry',()=>{
 const objects=[{id:'a',type:'point',xyz:[0,0,0]},{id:'b',type:'point',xyz:[3,0,0]},{id:'c',type:'point',xyz:[0,0,4]},{id:'s',type:'segment',refs:['a','b']},{id:'t',type:'triangle',refs:['a','b','c']},{id:'v',type:'sphere',refs:['a','b']}];
 const get=(id)=>Object.fromEntries(spatialObjectMeasurements(objects.find(o=>o.id===id).type,resolveGeometry3D(objects).get(id)));
 assert.deepEqual(get('s'),{Length:3});assert.deepEqual(get('t'),{Perimeter:12,Area:6});near(get('v').Volume,36*Math.PI);
 objects[1].xyz=[6,0,0];near(get('t').Area,12);near(get('v').Volume,288*Math.PI);
 objects[1].xyz=[0,0,0];assert.deepEqual(get('v'),{});
});
test('circle sections share measurements and infinite geometry has no finite length',()=>{
 const c={radius:2};for(const type of ['circle','planeSphereCircle','sphereSphereCircle'])assert.deepEqual(spatialObjectMeasurements(type,c),[['Radius',2],['Diameter',4],['Circumference',4*Math.PI],['Area',4*Math.PI]]);
 assert.deepEqual(spatialObjectMeasurements('line',{length:3}),[]);
 assert.deepEqual(spatialObjectMeasurements('sphere',null),[]);
});

test('spatial vector components preserve orientation and sphere diameter',()=>{
 const objects=[{id:'a',type:'point',xyz:[1,2,3]},{id:'b',type:'point',xyz:[-2,6,3]},{id:'v',type:'arrow',refs:['a','b']},{id:'s',type:'sphere',refs:['a','b']}];
 const resolved=resolveGeometry3D(objects);
 assert.deepEqual(Object.fromEntries(spatialObjectMeasurements('arrow',resolved.get('v'))),{Length:5,'Δx':-3,'Δy':4,'Δz':0});
 assert.equal(Object.fromEntries(spatialObjectMeasurements('sphere',resolved.get('s'))).Diameter,10);
 objects[1].xyz=[1,2,3];
 assert.deepEqual(spatialObjectMeasurements('arrow',resolveGeometry3D(objects).get('v')),[]);
});

 test('inspector retains ordered unavailable rows for degenerate polygons, solids and annotations',()=>{
  for(const [type,labels] of Object.entries({triangle:['Perimeter','Area'],polygon:['Perimeter','Area'],sphere:['Radius','Diameter','Surface area','Volume'],cuboid:['Surface area','Volume'],angleMeasurement:['Angle (rad)'],distanceMeasurement:['Distance'],surfaceAreaMeasurement:['Surface area'],volumeMeasurement:['Volume']})){
   assert.deepEqual(spatialInspectorMeasurements(type,null),labels.map(label=>[label,null]),type);
   assert.deepEqual(spatialObjectMeasurements(type,null),[],type);
  }
  for(const type of ['line','point','constructor','__proto__'])assert.deepEqual(spatialInspectorMeasurements(type,null),[]);
 });
 test('inspector recovers measurements after a degenerate triangle becomes valid',()=>{
  const objects=[{id:'a',type:'point',xyz:[0,0,0]},{id:'b',type:'point',xyz:[0,0,0]},{id:'c',type:'point',xyz:[0,0,4]},{id:'t',type:'triangle',refs:['a','b','c']}];
  const rows=()=>spatialInspectorMeasurements('triangle',resolveGeometry3D(objects).get('t'));
  assert.deepEqual(rows(),[['Perimeter',null],['Area',null]]);
  objects[1].xyz=[3,0,0];assert.deepEqual(rows(),[['Perimeter',12],['Area',6]]);
  objects[1].xyz=[0,0,0];assert.deepEqual(rows(),[['Perimeter',null],['Area',null]]);
 });
