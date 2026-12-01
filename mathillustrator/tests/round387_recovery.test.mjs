import test from 'node:test';
import assert from 'node:assert/strict';
import {parseImplicit,parseParametric,sampleImplicitPlot,sampleParametricPlot,sampleVectorField} from '../src/plot_modes.mjs';
import {parseExpression} from '../src/model.mjs';
import {sampleExplicitPlot} from '../src/plot.mjs';
import {add3DPlot,newScene3D,sample3DPlot,project3DScene} from '../src/plot3d.mjs';
import {recognizedPlotGeometry} from '../src/plot_geometry.mjs';
import {compileRegionCondition} from '../src/region_condition.mjs';
test('zero-set reduction is restricted to contour evaluation',()=>{
 for(const p of [2,4,6]){const expr=`(x-81.13)^${p}=0`;assert.equal(parseImplicit(expr)(83.13,0),2**p);const r=sampleImplicitPlot(parseImplicit(expr,{},true),x=>x,y=>y,192,192);assert.ok(r.segments.length);assert.ok(r.segments.flat().every(v=>Math.abs(v[0]-81.13)<.001));}
 assert.equal(parseImplicit('x^2=1',{},true)(2,0),3);
});
test('scale-aware small planes preserve all triangles, including domain coloring',()=>{
 for(const kind of ['surface3d','parametric3d','domain3d','implicit3d']){const s=1e-8,b={xMin:-s,xMax:s,yMin:-s,yMax:s,zMin:-s,zMax:s};const p=add3DPlot(newScene3D(),kind,kind==='parametric3d'?['u','v','0']:kind==='implicit3d'?['x']:['0'],b);if(kind==='parametric3d')Object.assign(p,{uMin:-s,uMax:s,vMin:-s,vMax:s});const r=sample3DPlot(p,17);assert.ok(r.faces.length);if(kind!=='implicit3d')assert.equal(r.faces.length,578);}
});
test('hidden poles and surface jumps do not bridge',()=>{
 const a=.237;for(const e of [`0.01/abs(x-${a})`,`0.01*(x-${a})^(-2)`,`0.01/((x-${a})*(x-${a}))`,`0.01*tan(x-${a}+pi/2)`,`0.2*sign(x-${a})`]){const r=sample3DPlot(add3DPlot(newScene3D(),'surface3d',[e]),17);assert.ok(r.faces.length);assert.ok(r.faces.every(f=>!(Math.min(...f.map(v=>v[0]))<a-1e-9&&Math.max(...f.map(v=>v[0]))>a+1e-9)));}
});
test('small parsed reciprocal curves retain a gap',()=>{
 const a=81.13;const explicit=sampleExplicitPlot(parseExpression('100+0.001/(x-a)',{a}),x=>x,y=>y,200,200);const param=sampleParametricPlot(parseParametric('t','100+0.001/(t-a)','t',{a}),0,200,p=>p);for(const r of [explicit,param]){assert.ok(r.segments.length);assert.ok(r.segments.every(s=>!s.slice(1).some((v,i)=>s[i][0]<a&&v[0]>a)));}
});
test('small translated circle radius, exact parameter endpoints, subnormal camera',()=>{
 assert.equal(recognizedPlotGeometry({type:'implicit',expr:'(x-900000)^2+(y-900000)^2=.0001^2'}).radius,.0001);
 let max=-Infinity;sampleParametricPlot(t=>{max=Math.max(t,max);return [t,0]},-1e6,1e-15,p=>p);assert.equal(max,1e-15);
 const s=newScene3D();Object.assign(s.options,{detail:8,fixRegion:true,fixedBounds:{xMin:0,xMax:Number.MIN_VALUE,yMin:-1,yMax:1,zMin:-1,zMax:1}});add3DPlot(s,'surface3d',['0'],{xMin:-1,xMax:1,yMin:-1,yMax:1,zMin:-1,zMax:1});assert.ok(project3DScene(s,800,600).cube.every(e=>e.every(Boolean)));
});
test('finite comparison overflow and vector norm overflow',()=>{
 assert.ok(compileRegionCondition('x>y',2)(1.7e308,-1.7e308)>0);assert.ok(Number.isNaN(compileRegionCondition('x>y',2)(Infinity,0)));
 assert.equal(sampleVectorField(()=>[1.3e308,1.3e308],{xMin:-4,xMax:4,yMin:-4,yMax:4},{density:3,normalized:true}).arrows.length,9);
});
