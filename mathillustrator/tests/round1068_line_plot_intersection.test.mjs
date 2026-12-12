import test from 'node:test';
import assert from 'node:assert/strict';
import {newScene3D,add3DPlot} from '../src/plot3d.mjs';
import {spatialLinePlotIntersection as intersect} from '../src/plot_geometry3d.mjs';
const plot=(kind,expr,values={})=>add3DPlot(newScene3D(),kind,expr,undefined,'pascal',values);
const line=(a,d,domain='infinite',length)=>({a,d,domain,length});
const xyz=(p,expected)=>{assert.ok(p);p.xyz.forEach((v,i)=>assert.ok(Math.abs(v-expected[i])<1e-10));};
test('line intersects graph and implicit plane without dependence on mesh',()=>{
 const l=line([0,0,0],[0,0,1]);for(const p of [plot('surface3d',['x+y+1']),plot('implicit3d',['z-x-y=1'])]){xyz(intersect(l,p),[0,0,1]);assert.equal(intersect(l,p,1),null);assert.equal(intersect(line([0,0,0],[0,0,1],'segment',.5),p),null);}
});
test('sphere branches remain stable after domain clipping and slider updates',()=>{
 const p=plot('implicit3d',['x^2+y^2+z^2=k^2'],{k:1}),l=line([0,0,0],[1,0,0]);
 xyz(intersect(l,p,0,{k:1}),[-1,0,0]);xyz(intersect(l,p,1,{k:2}),[2,0,0]);p.regionCondition='x>0';assert.equal(intersect(l,p,0,{k:1}),null);xyz(intersect(l,p,1,{k:1}),[1,0,0]);p.bounds.xMax=.5;assert.equal(intersect(l,p,1,{k:1}),null);
});
test('circle transverse and coplanar intersections respect parameter span',()=>{
 const p=plot('parametricCurve3d',['cos(t)','sin(t)','0']);p.tMin=0;p.tMax=2*Math.PI;
 xyz(intersect(line([0,0,0],[1,0,0]),p,0),[-1,0,0]);xyz(intersect(line([1,0,-1],[0,0,1]),p),[1,0,0]);assert.equal(intersect(line([1,0,-1],[0,0,1]),p,1),null);p.tMax=Math.PI;assert.equal(intersect(line([0,0,0],[1,0,0]),p),null);
});
test('finite plotted segment excludes extrapolation and coincident loci',()=>{
 const p=plot('parametricCurve3d',['t','0','0']);p.tMin=0;p.tMax=1;
 xyz(intersect(line([.5,0,0],[0,1,0]),p),[.5,0,0]);assert.equal(intersect(line([2,0,0],[0,1,0]),p),null);assert.equal(intersect(line([0,0,0],[1,0,0]),p),null);
});
test('unsupported nonlinear graph is not approximated as a carrier',()=>{assert.equal(intersect(line([0,0,0],[0,0,1]),plot('surface3d',['sin(x)'])),null);});
