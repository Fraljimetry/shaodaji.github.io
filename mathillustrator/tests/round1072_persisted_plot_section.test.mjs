import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc} from '../src/model.mjs';
import {add3DPlot} from '../src/plot3d.mjs';
import {submit3DAlgebra as add,spatialConstructionExpression as expr,applySpatialConstructionExpression as edit} from '../src/construction_expression3d.mjs';
import {createSpatialResolutionCache,spatialPlotSectionCandidates,spatialLineEndpoints} from '../src/geometry3d_model.mjs';
import {spatialConstructionPaths} from '../src/geometry3d_constructions.mjs';
import {scalarValues} from '../src/algebra.mjs';
import {captureSpatialMixedSelection,pasteSpatialMixedSelection} from '../src/spatial_clipboard.mjs';
import {spatialDeletionPlan,spatialSelectionKey} from '../src/spatial_interaction.mjs';
function fixture(){const d=newDoc();d.settings.plot3dEnabled=true;add(d,'k=Slider(1,3,1,1)');const p=add3DPlot(d.scene3d,'implicit3d',['x^2+y^2+z^2=k^2'],undefined,'pascal',scalarValues(d));const q=add3DPlot(d.scene3d,'surface3d',['x+y'],undefined,'pascal',scalarValues(d));add(d,'A=(0,0,0)');add(d,'B=(1,0,0)');add(d,'C=(0,1,0)');const plane=add(d,'P=Plane(A,B,C)');const cache=createSpatialResolutionCache(),get=()=>cache(d.scene3d.geometry,scalarValues(d),d.scene3d.plots);return {d,p,q,plane,get};}
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
test('circle section persists, follows slider, renders and supports downstream constraints',()=>{const {d,p,get}=fixture();const s=add(d,`S=PlotSectionCircle(P,${p.id})`),r=add(d,'R=PointOnObject(S,0)');near(get().get(s.id).radius,1);near(Math.hypot(...get().get(r.id).xyz),1);assert.ok(spatialConstructionPaths(s.type,get().get(s.id)).length);d.algebra.sliders[0].value=2;near(get().get(s.id).radius,2);near(Math.hypot(...get().get(r.id).xyz),2);assert.equal(expr(d,s),`PlotSectionCircle(P, ${p.id})`);edit(d,s.id,expr(d,s));validateDoc(JSON.parse(JSON.stringify(d)));p.bounds.xMax=.1;assert.equal(get().get(s.id),null);assert.equal(get().get(r.id),null);p.bounds.xMax=4;near(get().get(s.id).radius,2);});
test('segment section and its dilation remain finite',()=>{const {d,q,get}=fixture();q.bounds={xMin:-2,xMax:2,yMin:-1,yMax:1,zMin:-3,zMax:3};const s=add(d,`S=PlotSectionSegment(P,${q.id})`),t=add(d,'T=Dilate(S,A,amount=2)');const shape=get().get(s.id),copy=get().get(t.id);assert.equal(shape.domain,'segment');near(shape.length,2*Math.sqrt(2));assert.equal(copy.domain,'segment');near(copy.length,2*shape.length);assert.deepEqual(spatialLineEndpoints(copy,q.bounds),[copy.a,copy.b]);assert.equal(expr(d,t),'Dilate(S, A, amount=2)');validateDoc(JSON.parse(JSON.stringify(d)));edit(d,t.id,`PlotSectionSegment(P,${q.id})`);assert.equal(t.transform,undefined);assert.equal(t.plotId,q.id);edit(d,t.id,'Dilate(S,A,amount=2)');assert.equal(t.plotId,undefined);validateDoc(d);});
test('section candidate allocation, dependency copy, deletion and invalid references',()=>{const {d,p,plane,get}=fixture();const c=spatialPlotSectionCandidates(d.scene3d.geometry,plane.id,p.id,scalarValues(d),d.scene3d.plots);assert.equal(c.length,1);assert.equal(c[0].type,'plotSectionCircle');const s=add(d,`S=PlotSectionCircle(P,${p.id})`),t=add(d,'T=Dilate(S,A,amount=2)');const clip=captureSpatialMixedSelection(d,[t.id],[]),result=pasteSpatialMixedSelection(d,clip),child=d.scene3d.geometry.find(o=>o.id===result.geometry[0]),copy=d.scene3d.geometry.find(o=>o.id===child.refs[0]);assert.equal(copy.plotId,result.plots[0]);near(get().get(child.id).radius,2);const plan=spatialDeletionPlan(d,[spatialSelectionKey('plot',p.id)]);assert.ok(plan.geometry.has(s.id)&&plan.geometry.has(t.id));assert.throws(()=>add(d,'Bad=PlotSectionCircle(P,999)'));validateDoc(d);});
test('shared candidate resolution preserves unique IDs, type and parent eligibility',()=>{
 const {d,p,q,plane}=fixture();
 const objects=d.scene3d.geometry,values=scalarValues(d),plots=d.scene3d.plots;
 const occupied=new Set(objects.map(o=>o.id));
 for(const [plot,type] of [[p,'plotSectionCircle'],[q,'plotSectionSegment']]){
  const candidates=spatialPlotSectionCandidates(objects,plane.id,plot.id,values,plots);
  assert.equal(candidates.length,1);assert.equal(candidates[0].type,type);assert.ok(!occupied.has(candidates[0].id));
  assert.deepEqual(candidates[0].refs,[plane.id]);assert.equal(candidates[0].plotId,plot.id);
 }
 assert.deepEqual(spatialPlotSectionCandidates(objects,objects[0].id,p.id,values,plots),[]);
 assert.deepEqual(spatialPlotSectionCandidates(objects,plane.id,999,values,plots),[]);
 assert.equal(objects.length,occupied.size);
});
