import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluateAlgebra} from '../src/algebra.mjs';
test('cached tokens never retain parameter values or evaluation errors',()=>{
 const expr='a^2+sin(pi/2)';
 assert.equal(evaluateAlgebra(expr,{a:2}),5);
 assert.throws(()=>evaluateAlgebra(expr,{}),/Undefined parameter/);
 assert.equal(evaluateAlgebra(expr,{a:3}),10);
 assert.throws(()=>evaluateAlgebra('1/a',{a:0}),/out of range/);
 assert.equal(evaluateAlgebra('1/a',{a:2}),.5);
});
test('token cache turnover preserves arithmetic and lexical errors',()=>{
 for(let i=0;i<1100;i++)assert.equal(evaluateAlgebra(`a+${i}`,{a:2}),i+2);
 assert.equal(evaluateAlgebra('a+0',{a:9}),9);
 for(let i=0;i<2;i++)assert.throws(()=>evaluateAlgebra('a@2',{a:3}),/Unsupported expression character/);
});
