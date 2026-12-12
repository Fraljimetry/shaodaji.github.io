import test from 'node:test';
import assert from 'node:assert/strict';
import {newScene3D,add3DPlot} from '../src/plot3d.mjs';
import {spatialPlanePlotSection as section} from '../src/plot_geometry3d.mjs';
const plot=(kind,a,values={})=>add3DPlot(newScene3D(),kind,[a],undefined,'pascal',values);
const plane=(origin,normal)=>({origin,normal});
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,`${x} != ${y}`);
test('plane-plane intersection is clipped to the plotting box',()=>{
 const p=plot('surface3d','x+y');p.bounds={xMin:-2,xMax:2,yMin:-1,yMax:1,zMin:-3,zMax:3};
 const s=section(plane([0,0,0],[1,0,0]),p);assert.equal(s.kind,'segment');
 for(const q of [s.a,s.b]){near(q[0],0);near(q[1],q[2]);near(Math.abs(q[1]),1);}
 assert.equal(section(plane([3,0,0],[1,0,0]),p),null);
 p.regionCondition='x>0';assert.equal(section(plane([0,0,0],[1,0,0]),p),null);
});
test('sphere section is analytic and recomputes from slider values',()=>{
 const p=plot('implicit3d','x^2+y^2+z^2=k^2',{k:2});const pl=plane([0,0,1],[0,0,1]);
 const s=section(pl,p,{k:2});assert.equal(s.kind,'circle');near(s.radius,Math.sqrt(3));assert.deepEqual(s.center,[0,0,1]);
 near(section(pl,p,{k:3}).radius,Math.sqrt(8));assert.equal(section(pl,p,{k:1}),null);
 p.bounds.xMax=.5;assert.equal(section(pl,p,{k:2}),null);
});
test('unsupported nonlinear and coincident planes do not fabricate sections',()=>{
 assert.equal(section(plane([0,0,0],[0,0,1]),plot('surface3d','0')),null);
 assert.equal(section(plane([0,0,0],[0,0,1]),plot('surface3d','sin(x)')),null);
});
