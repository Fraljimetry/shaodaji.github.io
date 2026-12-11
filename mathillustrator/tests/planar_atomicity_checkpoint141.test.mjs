import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,command,validateDoc} from '../src/model.mjs';
import {evaluateAlgebra,createSlider,recalculateAlgebra,spatialFormulaNames} from '../src/algebra.mjs';
const fixture=()=>{const d=newDoc();command(d,'A=(0,0)');command(d,'B=(1,0)');return d;};
test('invalid direct measurement commands do not consume IDs or append objects',()=>{
 const d=fixture();const before=structuredClone(d);
 for(const source of ['FixedLength(A,B,1e-8)','FixedAngle(A,B,7)','Dilate(A,B,0)','Rotate(A,B,1/0)','C=FixedLength(A,B,missing)']){
  assert.throws(()=>command(d,source));assert.deepEqual(d,before,source);
 }
 const valid=command(d,'C=FixedLength(A,B,2e-8)');assert.equal(valid.length,2e-8);validateDoc(d);
});
test('fixed-length lower endpoint rejects all staged cache writes',()=>{
 const d=fixture();const t=createSlider(d,'t',{min:0,max:1,value:1});command(d,'P=(t,0)');command(d,'FixedLength(A,B,t)');
 const before=structuredClone(d.objects);t.value=1e-8;assert.throws(()=>recalculateAlgebra(d),/range/);assert.deepEqual(d.objects,before);
 t.value=2e-8;recalculateAlgebra(d);validateDoc(d);assert.equal(d.objects.at(-1).length,2e-8);
});
test('invalid scalar values cannot be concealed by an outer function',()=>{
 for(const value of [Infinity,-Infinity,NaN,undefined,'2',1e10]){
  assert.throws(()=>evaluateAlgebra('min(t,1)',{t:value}),/range/);
  assert.deepEqual([...spatialFormulaNames(['min(t,1)'],{t:value})],['t']);
 }
 assert.equal(evaluateAlgebra('min(t,1)',{t:2}),1);
});
