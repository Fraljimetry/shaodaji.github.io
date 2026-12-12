import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc} from '../src/model.mjs';
import {submit3DAlgebra as add} from '../src/construction_expression3d.mjs';
import {spatialToolAccepts,spatialToolArity,spatialToolCandidates,resolveGeometry3D} from '../src/geometry3d_model.mjs';
test('unified reflection dispatch and inversion tool',()=>{
 const d=newDoc();for(const s of ['O=(0,0,0)','A=(2,3,4)','B=(1,0,0)','C=(0,1,0)','L=Line(O,B)','H=Plane(O,B,C)','S=Sphere(O,B)'])add(d,s);
 const g=d.scene3d.geometry, id=n=>g.find(o=>o.name===n).id;
 for(const [name,type,xyz] of [['O','pointReflection',[-2,-3,-4]],['L','axialReflection',[2,-3,-4]],['H','reflectedPoint',[2,3,-4]]]){
 assert.equal(spatialToolArity('reflection'),2);assert.ok(spatialToolAccepts('reflection',['point'],g.find(o=>o.name===name).type));const [p]=spatialToolCandidates(g,'reflection',[id('A'),id(name)]);assert.equal(p.type,type);assert.ok(resolveGeometry3D([...g,p]).get(p.id).xyz.every((v,i)=>Math.abs(v-xyz[i])<1e-12));
 }
 assert.equal(spatialToolAccepts('invertedPoint',[],'line'),false);assert.equal(spatialToolCandidates(g,'invertedPoint',[id('A'),id('S')]).length,1);
});
