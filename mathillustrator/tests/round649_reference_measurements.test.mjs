import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveGeometry3D,spatialRelationCandidates} from '../src/geometry3d_model.mjs';
import {spatialReferenceMeasurement} from '../src/geometry3d_measurements.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`);
test('persistent area and volume recover and track sphere radius',()=>{
 const objects=[{id:'a',type:'point',xyz:[0,0,0]},{id:'b',type:'point',xyz:[2,0,0]},{id:'s',type:'sphere',refs:['a','b']}];
 for(const type of ['surfaceAreaMeasurement','volumeMeasurement'])objects.push(...spatialRelationCandidates(objects,type,['s']));
 assert.equal(objects.length,5);const get=()=>resolveGeometry3D(objects);near(get().get(objects[3].id).value,16*Math.PI);near(get().get(objects[4].id).value,32*Math.PI/3);
 objects[1].xyz=[0,0,0];assert.equal(get().get(objects[3].id),null);objects[1].xyz=[3,0,0];near(get().get(objects[4].id).value,36*Math.PI);
 assert.deepEqual(resolveGeometry3D(JSON.parse(JSON.stringify(objects))),get());
});
test('unoriented angle contracts, parallel and perpendicular endpoints',()=>{
 const plane=normal=>({normal,origin:[0,0,0]});const line=d=>({d,a:[1,2,3]});
 for(const sign of [-1,1]){near(spatialReferenceMeasurement('dihedralAngleMeasurement',[plane([0,0,1]),plane([sign,0,sign])]).value,Math.PI/4);near(spatialReferenceMeasurement('linePlaneAngleMeasurement',[line([sign,0,sign]),plane([0,0,1])]).value,Math.PI/4);}
 near(spatialReferenceMeasurement('dihedralAngleMeasurement',[plane([0,0,1]),plane([0,0,-1])]).value,0);
 near(spatialReferenceMeasurement('linePlaneAngleMeasurement',[line([0,0,1]),plane([0,0,1])]).value,Math.PI/2);
});
test('angle references validate and recover after degeneration',()=>{
 const objects=[[0,0,0],[1,0,0],[0,1,0],[0,0,1]].map((xyz,i)=>({id:`p${i}`,type:'point',xyz}));objects.push({id:'xy',type:'plane',refs:['p0','p1','p2']},{id:'xz',type:'plane',refs:['p0','p1','p3']},{id:'l',type:'line',refs:['p0','p3']});
 for(const [type,refs] of [['dihedralAngleMeasurement',['xy','xz']],['linePlaneAngleMeasurement',['l','xy']]])objects.push(...spatialRelationCandidates(objects,type,refs));
 assert.equal(objects.length,9);for(const o of objects.slice(-2))near(resolveGeometry3D(objects).get(o.id).value,Math.PI/2);
 assert.deepEqual(spatialRelationCandidates(objects,'volumeMeasurement',['xy']),[]);objects[3].xyz=[0,0,0];for(const o of objects.slice(-2))assert.equal(resolveGeometry3D(objects).get(o.id),null);
});
