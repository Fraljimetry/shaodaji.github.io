import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit3DAlgebra as add} from '../src/construction_expression3d.mjs';
import {captureSpatialSelection as capture,pasteSpatialSelection as paste} from '../src/spatial_clipboard.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {scalarValues} from '../src/algebra.mjs';
const seed=()=>{const d=newDoc();for(const s of ['t=Slider(-2,2,0.1,1)','O=(0,0,0)','A=(1/t,0,0)','L=Segment(O,A)'])add(d,s);return d;};
test('copy closure remaps shared parents and retains scalar formulas',()=>{const d=seed(),l=d.scene3d.geometry.at(-1),c=capture(d,[l.id]);const [id]=paste(d,c);const o=d.scene3d.geometry.find(o=>o.id===id);assert.equal(c.objects.length,3);assert.ok(o.refs.every(r=>!l.refs.includes(r)));assert.equal(o.name,undefined);assert.deepEqual(d.scene3d.geometry.find(x=>x.id===o.refs[1]).xyzExpr,['1/t','0','0']);d.algebra.sliders[0].value=0;assert.equal(resolveGeometry3D(d.scene3d.geometry,scalarValues(d)).get(id),null);d.algebra.sliders[0].value=2;assert.ok(resolveGeometry3D(d.scene3d.geometry,scalarValues(d)).get(id));validateDoc(JSON.parse(JSON.stringify(d)));});
test('missing parameter and malformed closure reject atomically',()=>{const d=seed(),c=capture(d,[d.scene3d.geometry.at(-1).id]),target=newDoc(),before=JSON.stringify(target);assert.throws(()=>paste(target,c));assert.equal(JSON.stringify(target),before);const original=JSON.stringify(d);assert.throws(()=>paste(d,{...c,roots:[c.objects[0].id]}));assert.equal(JSON.stringify(d),original);});
test('copy snapshot is independent of later source mutation',()=>{const d=seed(),c=capture(d,[d.scene3d.geometry.at(-1).id]);d.scene3d.geometry[0].xyz[0]=5;const [id]=paste(d,c),o=d.scene3d.geometry.find(x=>x.id===id);assert.deepEqual(d.scene3d.geometry.find(x=>x.id===o.refs[0]).xyz,[0,0,0]);});
test('destination binding reporting is deduplicated and only emitted after successful paste',()=>{const d=seed(),c=capture(d,[d.scene3d.geometry.at(-1).id]),names=new Set();assert.throws(()=>paste(newDoc(),c,{parameterNames:names}));assert.equal(names.size,0);paste(d,c,{parameterNames:names});assert.deepEqual([...names],['t']);});

import {captureSpatialMixedSelection,pasteSpatialMixedSelection} from '../src/spatial_clipboard.mjs';
import {add3DPlot} from '../src/plot3d.mjs';
test('mixed copy preserves plot appearance and remaps geometry in one paste',()=>{const d=seed(),p=add3DPlot(d.scene3d,'surface3d',['x+y']);p.opacity=.4;const c=captureSpatialMixedSelection(d,[d.scene3d.geometry.at(-1).id],[p.id]);const result=pasteSpatialMixedSelection(d,c);assert.equal(d.scene3d.geometry.length,6);assert.equal(d.scene3d.plots.length,2);assert.notEqual(result.plots[0],p.id);assert.equal(d.scene3d.plots.at(-1).opacity,.4);assert.equal(d.scene3d.plots.at(-1).a,'x+y');validateDoc(d);});
test('invalid mixed plot rejects whole paste including geometry',()=>{const d=seed(),p=add3DPlot(d.scene3d,'surface3d',['x+y']);const c=captureSpatialMixedSelection(d,[d.scene3d.geometry.at(-1).id],[p.id]);c.plots[0].opacity=2;const before=JSON.stringify(d);assert.throws(()=>pasteSpatialMixedSelection(d,c));assert.equal(JSON.stringify(d),before);});

test('plot-only clipboard works in a legacy scene without geometry',()=>{
 const d=newDoc();const p=add3DPlot(d.scene3d,'surface3d',['x+y']);
 assert.equal(d.scene3d.geometry,undefined);
 const clip=captureSpatialMixedSelection(d,[],[p.id]);
 const pasted=pasteSpatialMixedSelection(d,clip);
 assert.deepEqual(pasted.geometry,[]);assert.equal(d.scene3d.geometry,undefined);
 assert.equal(d.scene3d.plots.length,2);assert.notEqual(pasted.plots[0],p.id);validateDoc(d);
});
test('malformed or duplicate source plot identities reject the entire mixed clipboard',()=>{
 const d=seed(),p=add3DPlot(d.scene3d,'surface3d',['x+y']);
 const c=captureSpatialMixedSelection(d,[d.scene3d.geometry.at(-1).id],[p.id]);
 const before=JSON.stringify(d);
 for(const plots of [[c.plots[0],c.plots[0]],[{...c.plots[0],id:0}],[null]]){
  assert.throws(()=>pasteSpatialMixedSelection(d,{...c,plots}),/Invalid spatial clipboard plot identity/);
  assert.equal(JSON.stringify(d),before);
 }
});
test('spatial curve clipboard preserves expressions, parameter bounds and line pattern',async()=>{const {newScene3D,add3DPlot}=await import('../src/plot3d.mjs');const {captureSpatialMixedSelection,pasteSpatialMixedSelection}=await import('../src/spatial_clipboard.mjs');const doc={scene3d:newScene3D()},p=add3DPlot(doc.scene3d,'parametricCurve3d',['cos(t)','sin(t)','t/2']);Object.assign(p,{tMin:-2,tMax:7,linePattern:'dotted',lineWidth:3});const clip=captureSpatialMixedSelection(doc,[],[p.id]);const result=pasteSpatialMixedSelection(doc,clip);const copy=doc.scene3d.plots.find(q=>q.id===result.plots[0]);assert.deepEqual({...copy,id:p.id,name:p.name},p);});
