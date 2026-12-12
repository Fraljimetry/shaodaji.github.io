import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveGeometry3D,validateGeometry3D,spatialToolAccepts,spatialToolArity,spatialToolCandidates} from '../src/geometry3d_model.mjs';
import {submit3DAlgebra,spatialConstructionExpression} from '../src/construction_expression3d.mjs';
import {newDoc} from '../src/model.mjs';
const fixture=()=>[...[[0,0,0],[1,0,0],[0,1,0],[1,1,1],[0,1,1]].map((xyz,i)=>({id:`p${i}`,type:'point',xyz})),{id:'L',type:'line',refs:['p0','p1']},{id:'M',type:'line',refs:['p3','p4']},{id:'N',type:'line',refs:['p0','p2']},{id:'H',type:'plane',refs:['p0','p1','p2']}];
test('distance tools accept either order, persist point-first',()=>{
 const objects=fixture();
 for(const [id,kind] of [['L','line'],['H','plane']]){
  assert.ok(spatialToolAccepts('distanceMeasurement',[],kind));assert.ok(spatialToolAccepts('distanceMeasurement',[kind],'point'));assert.ok(!spatialToolAccepts('distanceMeasurement',[kind],'line'));
  assert.deepEqual(spatialToolCandidates(objects,'distanceMeasurement',[id,'p3']),spatialToolCandidates(objects,'distanceMeasurement',['p3',id]));
 }
});
test('two-line angle is unoriented, works for skew lines and recovers',()=>{
 const objects=fixture();assert.equal(spatialToolArity('angleMeasurement','line'),2);assert.equal(spatialToolArity('angleMeasurement','point'),3);assert.ok(spatialToolAccepts('angleMeasurement',['line'],'line'));assert.ok(!spatialToolAccepts('angleMeasurement',['line'],'point'));
 for(const [ref,expected] of [['M',0],['N',Math.PI/2]]){const [o]=spatialToolCandidates(objects,'angleMeasurement',['L',ref]);objects.push(o);assert.equal(resolveGeometry3D(objects).get(o.id).value,expected);}
 assert.deepEqual(resolveGeometry3D(JSON.parse(JSON.stringify(objects))),resolveGeometry3D(objects));
 objects[1].xyz=[0,0,0];assert.equal(resolveGeometry3D(objects).get(objects.at(-1).id),null);objects[1].xyz=[1,0,0];assert.equal(resolveGeometry3D(objects).get(objects.at(-1).id).value,Math.PI/2);
 assert.throws(()=>validateGeometry3D([...objects,{id:'bad',type:'angleMeasurement',refs:['L','p0']}]));
});
test('algebra supports canonical reverse distances, two-line angles and original three-point angles',()=>{
 const doc=newDoc();doc.scene3d.geometry=fixture();
 const d=submit3DAlgebra(doc,'d = Distance(H,p3)');assert.deepEqual(d.refs,['p3','H']);assert.equal(spatialConstructionExpression(doc,d),'Distance(p3, H)');
 const a=submit3DAlgebra(doc,'a = Angle(L,N)');assert.equal(spatialConstructionExpression(doc,a),'Angle(L, N)');
 const b=submit3DAlgebra(doc,'b = Angle(p1,p0,p2)');assert.equal(resolveGeometry3D(doc.scene3d.geometry).get(b.id).value,Math.PI/2);
});
test('parallel plane distance handles orientation, coincidence, invalidity and recovery',()=>{
 const doc=newDoc(); const objects=doc.scene3d.geometry=fixture();
 objects.push({id:'p5',type:'point',xyz:[1,0,1]},{id:'K',type:'plane',refs:['p4','p3','p5']});
 assert.ok(spatialToolAccepts('distanceMeasurement',['plane'],'plane'));
 assert.ok(!spatialToolAccepts('distanceMeasurement',['plane'],'line'));
 const d=submit3DAlgebra(doc,'d = Distance(H,K)');
 assert.equal(resolveGeometry3D(objects).get(d.id).value,1);
 assert.equal(spatialConstructionExpression(doc,d),'Distance(H, K)');
 assert.equal(spatialToolCandidates(objects,'distanceMeasurement',['K','H']).length,1);
 objects.find(o=>o.id==='p5').xyz=[1,0,2]; assert.equal(resolveGeometry3D(objects).get(d.id),null);
 objects.find(o=>o.id==='p5').xyz=[1,0,1]; assert.equal(resolveGeometry3D(objects).get(d.id).value,1);
 for(const id of ['p3','p4','p5'])objects.find(o=>o.id===id).xyz[2]=0;
 assert.equal(resolveGeometry3D(objects).get(d.id).value,0);
 assert.equal(resolveGeometry3D(JSON.parse(JSON.stringify(objects))).get(d.id).value,0);
});
