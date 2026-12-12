import test from 'node:test';
import assert from 'node:assert/strict';
import {newScene3D,add3DPlot} from '../src/plot3d.mjs';
import {spatialReferenceKey,spatialReferenceGraph,compileSpatialPlotPoint,spatialPlotPointDependencies} from '../src/plot_geometry3d.mjs';
const plot=(kind,expr,values={})=>add3DPlot(newScene3D(),kind,expr,undefined,'pascal',values);
test('typed reference identities preserve numeric and textual IDs without collisions',()=>{
 const scene={plots:[{id:1}],geometry:[{id:'1'},{id:'plot:1',refs:['1']}]};
 const graph=spatialReferenceGraph(scene);
 assert.equal(graph.byId.size,3);assert.equal(graph.byId.get('plot:1').source,scene.plots[0]);
 assert.deepEqual([...graph.descendants(['geometry:1'])],['geometry:1','geometry:plot:1']);
 assert.throws(()=>spatialReferenceKey('plot','1'));assert.throws(()=>spatialReferenceKey('geometry',1));
 assert.throws(()=>spatialReferenceGraph({geometry:[{id:'a',refs:['b']}]}));
 assert.throws(()=>spatialReferenceGraph({geometry:[{id:'a',refs:['a']}]}));
});
test('graph point evaluates directly and respects range and region',()=>{
 const p=plot('surface3d',['x+y','','']);p.regionCondition='x>0';const at=compileSpatialPlotPoint(p);
 assert.deepEqual(at([1,2]),{xyz:[1,2,3]});assert.equal(at([0,1]),null);assert.equal(at([1,4]),null);assert.equal(at([5,0]),null);assert.equal(at([1]),null);
});
test('curve references evaluate intrinsic parameters with live slider snapshots',()=>{
 const p=plot('parametricCurve3d',['k*cos(t)','k*sin(t)','t'],{k:1});
 assert.deepEqual([...spatialPlotPointDependencies(p,['k','t','unused'])],['k']);
 assert.deepEqual(compileSpatialPlotPoint(p,{k:1})([0]),{xyz:[1,0,0]});
 assert.deepEqual(compileSpatialPlotPoint(p,{k:2})([0]),{xyz:[2,0,0]});
 assert.equal(compileSpatialPlotPoint(p,{k:1})([NaN]),null);
 p.c='1/t';assert.equal(compileSpatialPlotPoint(p,{k:1})([0]),null);
});
test('cylindrical and spherical parameterization use existing mathematical conversion',()=>{
 const p=plot('parametric3d',['2','u','v']);p.coordinateSystem='cylindrical';
 assert.deepEqual(compileSpatialPlotPoint(p)([0,0]),{xyz:[2,0,0]});
 p.coordinateSystem='spherical';assert.deepEqual(compileSpatialPlotPoint(p)([0,0]),{xyz:[0,0,2]});
});
test('implicit surfaces and vector fields do not advertise unsupported parameterization',()=>{
 assert.equal(compileSpatialPlotPoint(plot('implicit3d',['x^2+y^2+z^2=1','',''])),null);
 assert.equal(compileSpatialPlotPoint(plot('vector3d',['1','0','0'])),null);
});
