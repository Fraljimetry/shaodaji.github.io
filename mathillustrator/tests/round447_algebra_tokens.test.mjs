import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluateAlgebra,remapScalarNames,spatialFormulaNames} from '../src/algebra.mjs';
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

test('implicit scalar products preserve precedence, parameter identity and scientific notation',()=>{
 const values={a:3,ab:7};
 for(const [source,expected] of [['2a',6],['2π',2*Math.PI],['2(a+1)',8],['(a+1)(a-1)',8],['2sin(π/2)',2],['a(a+1)',12],['2a^2',18],['−2a^2',-18],['2ab',14],['1e-3a',.003],['πa',3*Math.PI]])assert.ok(Math.abs(evaluateAlgebra(source,values)-expected)<1e-12,source);
 for(const source of ['2 3','unknown(2)','sin()','window.location'])assert.throws(()=>evaluateAlgebra(source,values));
});

test('implicit scalar names remain discoverable and can be renamed without touching scientific literals',()=>{
 const source='2a+1e-3a+πa+(a+1)';
 assert.deepEqual([...spatialFormulaNames([source],{a:3})],['a']);
 const renamed=remapScalarNames(source,new Map([['a','width']]));
 assert.equal(renamed,'2width+1e-3width+πwidth+(width+1)');
 assert.equal(evaluateAlgebra(source,{a:3}),evaluateAlgebra(renamed,{width:3}));
});
