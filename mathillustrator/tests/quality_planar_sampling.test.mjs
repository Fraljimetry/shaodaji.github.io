import test from 'node:test';
import assert from 'node:assert/strict';
import {planarSamplingParameters,plotArtifactKey,createPlotArtifactCache} from '../src/plot_cache.mjs';
const params={a:2,b:3,x:4,t:5,z:6,i:7,alpha:8};
for(const [plot,expected] of [
 [{type:'function',expr:'2alpha*x+a'}, {a:2,alpha:8}],
 [{type:'implicit',expr:'x^2+y^2=a^2'}, {a:2}],
 [{type:'implicit',expr:'x+y=b',colorRange:true}, {b:3}],
 [{type:'parametric',parameter:'t',xExpr:'a*cos(t)',yExpr:'b*sin(t)'}, {a:2,b:3}],
 [{type:'parametric',polar:true,rExpr:'a*cos(t)',xExpr:'b',yExpr:'b'}, {a:2}],
 [{type:'domainColoring',expr:'a*z+i'}, {a:2}],
 [{type:'function',expr:'1e-3*x'}, {}]
])test('lexical sampling dependencies '+JSON.stringify(plot),()=>assert.deepEqual(planarSamplingParameters(plot,params),expected));
test('unrelated slider animation reuses artifact, active slider and signed zero invalidate',()=>{
 const plot={type:'function',expr:'a*x'},cache=createPlotArtifactCache();let computations=0;
 const get=p=>cache.get(plotArtifactKey(plot,p,{}, {},{},100),()=>({content:String(++computations)}));
 for(let b=0;b<100;b++)get({a:2,b});assert.equal(computations,1);
 get({a:3,b:99});get({a:0});get({a:-0});assert.equal(computations,4);
});
test('invalid or unknown inputs retain conservative identity',()=>{
 assert.equal(planarSamplingParameters({type:'function',expr:'???'},params),params);
 assert.equal(planarSamplingParameters({type:'other'},params),params);
});
