import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc} from '../src/model.mjs';
import {submit3DAlgebra as add,spatialConstructionExpression as expr,applySpatialConstructionExpression as edit} from '../src/construction_expression3d.mjs';
import {submit2DAlgebra} from '../src/construction_expression.mjs';
const scene=()=>{const d=newDoc();d.settings.plot3dEnabled=true;d.scene3d.geometry=[];return d;};
test('shared slider grammar accepts constructor whitespace and multiline arguments in both dimensions',()=>{
 for(const submit of [add,submit2DAlgebra]){const d=scene();submit(d,'t = Slider (\n0, 10,\n0.5, 2)');assert.equal(d.algebra.sliders[0].name,'t');assert.equal(d.algebra.sliders[0].value,2);}
});
test('legacy IDs remain reserved even when their objects have identifier names',()=>{
 const d=scene();d.scene3d.geometry.push({id:'legacy',name:'A',type:'point',xyz:[0,0,0]});const before=JSON.stringify(d);assert.throws(()=>add(d,'legacy=(1,2,3)'),/reserved/);assert.equal(JSON.stringify(d),before);
});
test('editable expressions never advertise syntactically unusable legacy IDs',()=>{
 const d=scene();d.scene3d.geometry.push({id:'old-point',type:'point',xyz:[0,0,0]},{id:'g2',type:'point',xyz:[1,0,0]},{id:'g3',type:'line',refs:['old-point','g2']});assert.equal(expr(d,d.scene3d.geometry[2]),'Line("old-point", g2)');const before=structuredClone(d.scene3d.geometry[2]);edit(d,before.id,expr(d,before));assert.deepEqual(d.scene3d.geometry[2],before);d.scene3d.geometry[0].name='A';assert.equal(expr(d,d.scene3d.geometry[2]),'Line(A, g2)');
});
