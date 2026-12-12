import test from 'node:test';
import assert from 'node:assert/strict';
import {newScene3D,add3DPlot,parse3D} from '../src/plot3d.mjs';
import {recognizeSpatialPlotCarrier as recognize} from '../src/plot_geometry3d.mjs';
const plot=(kind,expr,values={})=>add3DPlot(newScene3D(),kind,expr,undefined,'pascal',values);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-12,`${a} != ${b}`);
test('affine graph and implicit plane recognize with correct normal and domain',()=>{
 const p=plot('surface3d',['2x-3y+1']);p.regionCondition='x>0';const s=recognize(p);assert.equal(s.kind,'plane');assert.deepEqual(s.point,[0,0,1]);assert.equal(s.domain.regionCondition,'x>0');assert.deepEqual(s.domain.bounds,p.bounds);near(s.normal[0]/s.normal[2],-2);near(s.normal[1]/s.normal[2],3);
 const q=recognize(plot('implicit3d',['2x+3y-z=4']));assert.equal(q.kind,'plane');near(2*q.point[0]+3*q.point[1]-q.point[2],4);
});
test('translated sphere with equality, rejects ellipsoid and degenerate set',()=>{
 const s=recognize(plot('implicit3d',['(x-1)^2+(y+2)^2+(z-3)^2=4']));assert.equal(s.kind,'sphere');assert.deepEqual(s.center,[1,-2,3]);near(s.radius,2);
 for(const expr of ['x^2+2y^2+z^2=1','x^2+y^2+z^2=0','x^2+y^2+z^2=-1','x^2+y^2+z^2+xy=1'])assert.equal(recognize(plot('implicit3d',[expr])),null);
});
test('bounded affine curve matches evaluated endpoints with sliders',()=>{
 const p=plot('parametricCurve3d',['kt+1','2t','-t'],{k:2});p.tMin=-1;p.tMax=2;
 for(const k of [2,3]){const s=recognize(p,{k});const f=parse3D(p,null,false,{k});assert.equal(s.kind,'segment');assert.deepEqual(s.a,f(-1));assert.deepEqual(s.b,f(2));assert.equal(s.domain.tMin,-1);assert.equal(s.domain.tMax,2);}
});
test('circle in tilted plane from orthogonal equal length coefficients',()=>{
 const p=plot('parametricCurve3d',['3cos(t)+1','4cos(t)-1','5sin(t)']);p.tMax=2*Math.PI;const s=recognize(p);assert.equal(s.kind,'circle');assert.deepEqual(s.center,[1,-1,0]);near(s.radius,5);near(s.normal[0],.8);near(s.normal[1],-.6);
 p.tMax=Math.PI;assert.equal(recognize(p),null);p.tMax=2*Math.PI;p.c='4sin(t)';assert.equal(recognize(p),null);
});
test('cylindrical circle, signed radius, nontrivial angular parameter',()=>{
 const p=plot('parametricCurve3d',['-2','2t','1']);p.coordinateSystem='cylindrical';p.tMax=Math.PI;const s=recognize(p);assert.equal(s.kind,'circle');assert.equal(s.radius,2);assert.deepEqual(s.center,[0,0,1]);p.c='t';assert.equal(recognize(p),null);
});
test('unsupported syntax cannot become a recognized carrier by sampling or exponent aliasing',()=>{
 for(const expr of ['sin(x)','x^2','x^2*x^2','x/(x+1)','x^2^2','x/(x-x)'])assert.equal(recognize(plot('surface3d',[expr])),null);
 assert.equal(recognize(plot('parametricCurve3d',['cos(t)','sin(t)','t'])),null);
});
