import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveGeometry3D,spatialRelationCandidates} from '../src/geometry3d_model.mjs';
const points=[[0,0,0],[1,0,0],[0,1,0],[2,3,4]].map((xyz,i)=>({id:`p${i}`,type:'point',xyz}));
test('point to supporting line and plane: persistent distance, projection, recovery',()=>{
 const objects=structuredClone(points);objects.push({id:'l',type:'segment',refs:['p0','p1']},{id:'h',type:'plane',refs:['p0','p1','p2']});
 for(const id of ['l','h'])objects.push(...spatialRelationCandidates(objects,'distanceMeasurement',['p3',id]));
 assert.equal(objects.length,8);let r=resolveGeometry3D(objects);const [d,e]=objects.slice(-2).map(o=>o.id);
 assert.equal(r.get(d).value,5);assert.deepEqual(r.get(d).measurementPoints,[[2,3,4],[2,0,0]]);assert.equal(r.get(e).value,4);
 assert.deepEqual(resolveGeometry3D(JSON.parse(JSON.stringify(objects))),r);
 objects[1].xyz=[0,0,0];r=resolveGeometry3D(objects);assert.equal(r.get(d),null);assert.equal(r.get(e),null);
 objects[1].xyz=[1,0,0];assert.equal(resolveGeometry3D(objects).get(d).value,5);
});
