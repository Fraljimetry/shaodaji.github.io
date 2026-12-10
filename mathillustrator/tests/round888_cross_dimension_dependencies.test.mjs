import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,command,validateDoc} from '../src/model.mjs';
import {createSlider,recalculateAlgebra,scalarValues} from '../src/algebra.mjs';
import {submit3DAlgebra} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {translated} from '../src/i18n.mjs';
test('hidden planar dependency is identified and caches remain atomic',()=>{
 const d=newDoc(),s=createSlider(d,'t',{min:-2,max:2,step:1,value:1});
 const a=command(d,'A=(t,0)'),b=command(d,'B=(1/t,0)');
 d.settings.plot3dEnabled=true;
 const p=submit3DAlgebra(d,'P=(t,0,0)');
 const before=JSON.stringify(d);s.value=0;
 assert.throws(()=>recalculateAlgebra(d),/Planar dependency "B": Expression result out of range/);
 assert.deepEqual(a.xy,[1,0]);assert.deepEqual(b.xy,[1,0]);
 assert.deepEqual(resolveGeometry3D(d.scene3d.geometry,scalarValues(d)).get(p.id).xyz,[0,0,0]);
 s.value=1;recalculateAlgebra(d);assert.equal(JSON.stringify(d),before);
 s.value=-1;recalculateAlgebra(d);assert.doesNotThrow(()=>validateDoc(d));assert.deepEqual(a.xy,[-1,0]);
});
test('dependency diagnostic localizes the context and preserves object identity',()=>{
 assert.match(translated('Planar dependency "B": Expression result out of range.','zh'),/^二维依赖对象 "B"：/);
});
