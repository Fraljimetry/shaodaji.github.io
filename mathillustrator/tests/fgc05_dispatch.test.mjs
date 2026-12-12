import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc} from '../src/model.mjs';
import {submit3DAlgebra as add,spatialConstructionExpression} from '../src/construction_expression3d.mjs';
import {spatialToolAccepts,spatialToolArity,spatialToolCandidates,resolveGeometry3D,validateGeometry3D} from '../src/geometry3d_model.mjs';
test('unified angle covers plane pairs and mixed line-plane pairs in either order',()=>{
 const d=newDoc(); for(const s of ['O=(0,0,0)','A=(1,0,0)','B=(0,1,0)','C=(0,0,1)','L=Line(O,C)','H=Plane(O,A,B)','K=Plane(O,A,C)'])add(d,s);
 const g=d.scene3d.geometry,id=n=>g.find(o=>o.name===n).id;
 for(const [a,b,type] of [['H','K','dihedralAngleMeasurement'],['L','H','linePlaneAngleMeasurement'],['H','L','linePlaneAngleMeasurement']]){
  const refs=[id(a),id(b)], kinds=refs.map(id=>g.find(o=>o.id===id).type);
  assert.ok(spatialToolAccepts('angleMeasurement',[],kinds[0]));assert.equal(spatialToolArity('angleMeasurement',kinds[0]),2);assert.ok(spatialToolAccepts('angleMeasurement',[kinds[0]],kinds[1]));
  const [o]=spatialToolCandidates(g,'angleMeasurement',refs);assert.equal(o.type,type);assert.ok(Math.abs(resolveGeometry3D([...g,o]).get(o.id).value-Math.PI/2)<1e-12);validateGeometry3D([...g,o]);assert.ok(spatialConstructionExpression(d,o));
 }
 assert.deepEqual(spatialToolCandidates(g,'angleMeasurement',[id('H'),id('H')]),[]);
});
