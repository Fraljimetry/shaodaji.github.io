import test from 'node:test';
import assert from 'node:assert/strict';
import {samplingKey,plotArtifactKey} from '../src/plot_cache.mjs';
import {meshKey} from '../src/plot3d.mjs';
import {parseCurveExpression} from '../src/plot_modes.mjs';
test('sampling identities distinguish signed zero and literal markers',()=>{
 assert.notEqual(samplingKey([-0]),samplingKey([0]));
 assert.notEqual(samplingKey([-0]),samplingKey(['~negative-zero']));
 const p={type:'function',expr:'atan2(a,-1)'},s={},v={},size={};
 assert.notEqual(plotArtifactKey(p,{a:0},s,v,size),plotArtifactKey(p,{a:-0},s,v,size));
 assert.notEqual(meshKey({kind:'surface3d',bounds:{xMin:0}},8),meshKey({kind:'surface3d',bounds:{xMin:-0}},8));
});
test('modulo retains small same-sign remainders and divisor-sign semantics',()=>{
 const f=parseCurveExpression('mod(x,y)',['x','y']);
 for(const x of [1e-16,1e-10,.01,1,1e8])for(const y of [1,1e8,1e16,1e100])if(x<y){assert.equal(f({x,y}),x);assert.equal(f({x:-x,y:-y}),-x);}
 assert.equal(f({x:-3,y:5}),2);assert.equal(f({x:3,y:-5}),-2);assert.equal(f({x:-5,y:5}),0);assert.ok(Number.isNaN(f({x:1,y:0})));
});
