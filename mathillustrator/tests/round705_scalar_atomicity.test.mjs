import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc,command} from '../src/model.mjs';
import {createSlider,recalculateAlgebra,evaluateAlgebra,spatialFormulaNames} from '../src/algebra.mjs';
import {createSemanticConstruction as add} from '../src/construction_expression.mjs';

test('failed planar recalculation cannot partially update coordinate caches',()=>{
 const d=newDoc(),t=createSlider(d,'t',{min:-2,max:2,value:1});
 const a=add(d,'A=Point(t,0)'),b=add(d,'B=Point(1/t,0)');
 const original=structuredClone(d.objects);t.value=0;
 assert.throws(()=>recalculateAlgebra(d));assert.deepEqual(d.objects,original);
 t.value=-2;recalculateAlgebra(d);validateDoc(d);assert.deepEqual(a.xy,[-2,0]);assert.deepEqual(b.xy,[-.5,0]);
});
test('out of range measurement rejects all staged writes',()=>{
 const d=newDoc(),t=createSlider(d,'t',{min:-2,max:2,value:1});
 add(d,'A=Point(t,0)');command(d,'O=(0,0)');
 add(d,'B=Dilate(A,O,amount=t)');const original=structuredClone(d.objects);
 t.value=0;assert.throws(()=>recalculateAlgebra(d),/range/);assert.deepEqual(d.objects,original);
 t.value=-1;recalculateAlgebra(d);validateDoc(d);
});
test('undefined nested function values cannot be hidden by outer functions',()=>{
 for(const f of ['sign(log(0))','min(exp(1000),1)','max(log(0),0)']){
  assert.throws(()=>evaluateAlgebra(f),/range/);
  assert.doesNotThrow(()=>spatialFormulaNames([f]));
 }
 assert.equal(evaluateAlgebra('sign(log(1))'),0);
});
