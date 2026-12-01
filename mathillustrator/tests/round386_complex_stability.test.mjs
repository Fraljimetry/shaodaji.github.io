import test from 'node:test';
import assert from 'node:assert/strict';
import {parseComplexExpression} from '../src/plot_modes.mjs';
const evalAt=(f,x,y)=>parseComplexExpression(`${f}(z)`)(x,y);
const close=(a,b)=>assert.ok(Math.abs(a-b)<=1e-12*Math.max(Math.abs(b),1e-300),`${a} != ${b}`);
test('complex real-axis inverse limits retain branch side and small values',()=>{
 for(const y of [0,-0]){const s=Object.is(y,-0)?-1:1;close(evalAt('asin',2,y)[1],s*Math.acosh(2));close(evalAt('acos',2,y)[1],-s*Math.acosh(2));close(evalAt('acosh',-2,y)[1],s*Math.PI);close(evalAt('atanh',2,y)[1],s*Math.PI/2);}
 for(const f of ['asin','atan','asinh','atanh'])for(const x of [-1e-100,1e-100])close(evalAt(f,x,0)[0],Math[f](x));
 close(evalAt('asinh',-1e100,0)[0],Math.asinh(-1e100));
});
test('complex modulus and exponential intermediates avoid overflow',()=>{
 const x=1.7e308;close(evalAt('log',x,x)[0],Math.log(x)+Math.LN2/2);close(evalAt('sign',x,x)[0],Math.SQRT1_2);close(evalAt('sqrt',x,x)[0],Math.sqrt(x)*Math.sqrt((Math.SQRT2+1)/2));
 const y=Math.PI/4;close(evalAt('exp',710,y)[0],Math.exp(710+Math.log(Math.cos(y))));close(evalAt('tan',0,1000)[1],1);close(evalAt('tanh',-1000,0)[0],-1);
 close(evalAt('sqrt',-1,1e-20)[0],5e-21);close(parseComplexExpression('z^2')(1,1e-20)[1],2e-20);
});
