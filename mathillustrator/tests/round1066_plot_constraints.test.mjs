import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc} from '../src/model.mjs';
import {add3DPlot,validate3D} from '../src/plot3d.mjs';
import {resolveGeometry3D,createSpatialResolutionCache,spatialToolCandidates} from '../src/geometry3d_model.mjs';
import {submit3DAlgebra as add,spatialConstructionExpression as expr,applySpatialConstructionExpression as edit} from '../src/construction_expression3d.mjs';
import {spatialReferenceGraph,findSpatialPlotParameters,compileSpatialPlotPoint} from '../src/plot_geometry3d.mjs';
import {captureSpatialMixedSelection,pasteSpatialMixedSelection,pasteSpatialSelection} from '../src/spatial_clipboard.mjs';
import {captureEditorClipboard,pasteEditorClipboard} from '../src/mixed_clipboard.mjs';
import {spatialDeletionPlan,spatialSelectionKey,spatialLockedIds} from '../src/spatial_interaction.mjs';
import {restoreDeletedEntry} from '../src/trash_restore.mjs';
import {scalarValues} from '../src/algebra.mjs';
const fixture=()=>{const d=newDoc();d.settings.plot3dEnabled=true;add(d,'k=Slider(1,3,1,1)');const p=add3DPlot(d.scene3d,'parametricCurve3d',['k*cos(t)','k*sin(t)','t'],undefined,'pascal',scalarValues(d));p.tMax=2;const q=add(d,`Q=PointOnPlot(${p.id},0)`);const a=add(d,'A=(0,0,0)');const m=add(d,'M=Midpoint(Q,A)');return {d,p,q,a,m};};
const resolve=d=>resolveGeometry3D(d.scene3d.geometry,scalarValues(d),null,d.scene3d.plots);
const near=(a,b,eps=1e-7)=>assert.ok(Math.abs(a-b)<eps,`${a} != ${b}`);
test('persisted intrinsic points, slider recomputation, descendants and undefined recovery',()=>{
 const {d,p,q,m}=fixture();assert.deepEqual(resolve(d).get(m.id).xyz,[.5,0,0]);assert.equal(expr(d,q),`PointOnPlot(${p.id}, 0)`);const snapshot=validateDoc(JSON.parse(JSON.stringify(d)));assert.deepEqual(resolve(snapshot).get(q.id).xyz,[1,0,0]);
 const cache=createSpatialResolutionCache();const get=()=>cache(d.scene3d.geometry,scalarValues(d),d.scene3d.plots);const original=get();assert.equal(get(),original);d.algebra.sliders[0].value=2;assert.deepEqual(get().get(m.id).xyz,[1,0,0]);p.regionCondition='x<0';assert.equal(get().get(q.id),null);assert.equal(get().get(m.id),null);p.regionCondition='';assert.deepEqual(get().get(q.id).xyz,[2,0,0]);
 edit(d,q.id,`PointOnPlot(${p.id},1)`);near(get().get(q.id).xyz[2],1);p.tMax=.5;assert.equal(get().get(q.id),null);p.tMax=2;near(get().get(q.id).xyz[2],1);
 assert.ok(spatialToolCandidates(d.scene3d.geometry,'distanceMeasurement',[q.id,m.id],undefined,scalarValues(d),d.scene3d.plots).length);assert.ok(spatialReferenceGraph(d.scene3d).descendants([`plot:${p.id}`]).has(`geometry:${m.id}`));
});
test('Cartesian, cylindrical and spherical surface constraints and parent validation',()=>{
 const {d,q}=fixture();const f=add3DPlot(d.scene3d,'surface3d',['x+y'],undefined,'pascal',scalarValues(d));const s=add3DPlot(d.scene3d,'parametric3d',['2','u','v'],undefined,'pascal',scalarValues(d));s.coordinateSystem='cylindrical';const a=add(d,`PointOnPlot(${f.id},1,2)`);const b=add(d,`PointOnPlot(${s.id},0,0)`);assert.deepEqual(resolve(d).get(a.id).xyz,[1,2,3]);assert.deepEqual(resolve(d).get(b.id).xyz,[2,0,0]);s.coordinateSystem='spherical';assert.deepEqual(resolve(d).get(b.id).xyz,[0,0,2]);const before=JSON.stringify(d);for(const def of ['PointOnPlot(999,0)',`PointOnPlot(${f.id},0)`,`PointOnPlot(${f.id},0,1000)`]){assert.throws(()=>edit(d,q.id,def));assert.equal(JSON.stringify(d),before);}const bad=structuredClone(d);bad.scene3d.geometry.find(o=>o.id===q.id).plotId=999;assert.throws(()=>validate3D(bad.scene3d,scalarValues(bad)));const wrong=structuredClone(d);wrong.scene3d.geometry.find(o=>o.id===q.id).plotId=f.id;assert.throws(()=>validate3D(wrong.scene3d,scalarValues(wrong)));
});
test('geometry clipboard includes parent plot; fresh identity and selected slider remapping',()=>{
 const {d,p,q,m}=fixture();const clip=captureSpatialMixedSelection(d,[m.id],[]);assert.equal(clip.plots.length,1);assert.equal(clip.plots[0].id,p.id);const copied=pasteSpatialMixedSelection(d,clip);const child=d.scene3d.geometry.find(o=>o.id===copied.geometry[0]);const attached=d.scene3d.geometry.find(o=>o.id===child.refs[0]);assert.equal(attached.plotId,copied.plots[0]);assert.notEqual(attached.plotId,p.id);assert.deepEqual(resolve(d).get(child.id).xyz,[.5,0,0]);const before=JSON.stringify(d);assert.throws(()=>pasteSpatialSelection(d,clip.geometry));assert.equal(JSON.stringify(d),before);assert.throws(()=>pasteSpatialMixedSelection(d,{...clip,plots:[]}));assert.equal(JSON.stringify(d),before);
 const mixed=captureEditorClipboard(d,3,{geometry:[q.id],sliders:['k']});const independent=pasteEditorClipboard(d,mixed);const copy=d.scene3d.geometry.find(o=>o.id===independent.geometry[0]);const newPlot=d.scene3d.plots.find(o=>o.id===copy.plotId);assert.ok(newPlot.a.includes(independent.sliders[0]));d.algebra.sliders.find(s=>s.name===independent.sliders[0]).value=3;assert.deepEqual(resolve(d).get(copy.id).xyz,[3,0,0]);assert.deepEqual(resolve(d).get(q.id).xyz,[1,0,0]);
});
test('parent deletion cascade, inherited locks and trash snapshot identity',()=>{
 const {d,p,q,m}=fixture();const key=spatialSelectionKey('plot',p.id);const plan=spatialDeletionPlan(d,[key]);assert.deepEqual([...plan.geometry].sort(),[q.id,m.id].sort());q.locked=true;assert.equal(spatialDeletionPlan(d,[key]),null);q.locked=false;p.locked=true;assert.ok(spatialLockedIds(d.scene3d.geometry,d.algebra.sliders,d.scene3d.plots).has(m.id));p.locked=false;
 const entry={objects:[],geometry3d:[structuredClone(q),structuredClone(m)],spatialDependencies:[structuredClone(d.scene3d.geometry.find(o=>o.id===m.refs[1]))],spatialPlotDependencies:[structuredClone(p)]};d.scene3d.geometry=d.scene3d.geometry.filter(o=>![q.id,m.id].includes(o.id));p.a='2*cos(t)';assert.throws(()=>restoreDeletedEntry(d,entry));p.a=entry.spatialPlotDependencies[0].a;restoreDeletedEntry(d,entry);assert.deepEqual(resolve(d).get(m.id).xyz,[.5,0,0]);
});
test('bounded screen placement evaluates expressions rather than mesh interpolation',()=>{
 const {d,p}=fixture();const camera={project:([x,y,z])=>[100*x,100*z,y]};const value=.42,target=camera.project(compileSpatialPlotPoint(p,scalarValues(d))([value]).xyz);const t=findSpatialPlotParameters(p,scalarValues(d),camera,target.slice(0,2),{depth:target[2],tolerance:1});assert.ok(t);near(t[0],value,1e-5);assert.equal(findSpatialPlotParameters(p,scalarValues(d),camera,[5000,5000]),null);assert.equal(findSpatialPlotParameters(p,scalarValues(d),camera,target.slice(0,2),{occluded:()=>true}),null);
 const f=add3DPlot(d.scene3d,'surface3d',['x^2+y^2'],undefined,'pascal',scalarValues(d));const flat={project:([x,y,z])=>[100*x,100*y,z]};const uv=findSpatialPlotParameters(f,{},flat,[23,-47],{tolerance:.1});assert.ok(uv);near(uv[0],.23,1e-4);near(uv[1],-.47,1e-4);
});
test('multiple points share a parent evaluation snapshot without cross-snapshot leakage',()=>{
 const {d,p,q,m}=fixture();
 const b=add(d,`B=PointOnPlot(${p.id},1)`),cache=createSpatialResolutionCache();
 const get=values=>cache(d.scene3d.geometry,values,d.scene3d.plots);
 const first=get({k:1,u:0});
 assert.deepEqual(first.get(q.id).xyz,[1,0,0]);
 assert.deepEqual(first.get(b.id).xyz,[Math.cos(1),Math.sin(1),1]);
 assert.equal(get({k:1,u:2}),first);
 const next=get({k:2,u:2});
 assert.deepEqual(next.get(q.id).xyz,[2,0,0]);
 assert.deepEqual(next.get(b.id).xyz,[2*Math.cos(1),2*Math.sin(1),1]);
 assert.deepEqual(next.get(m.id).xyz,[1,0,0]);
 p.tMax=.5;assert.equal(get({k:2,u:2}).get(b.id),null);
 p.tMax=2;assert.deepEqual(get({k:2,u:2}).get(b.id).xyz,[2*Math.cos(1),2*Math.sin(1),1]);
});
