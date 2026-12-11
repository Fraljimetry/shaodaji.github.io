import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,command,validateDoc,clone} from '../src/model.mjs';
import {createSlider,scalarValues} from '../src/algebra.mjs';
import {submit3DAlgebra} from '../src/construction_expression3d.mjs';
import {add3DPlot} from '../src/plot3d.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {restoreDeletedEntry as restore} from '../src/trash_restore.mjs';

test('mixed deletion snapshot restores planar, spatial, plot and slider state together',()=>{
 const source=newDoc();createSlider(source,'k',{value:2});command(source,'A=(k,0)');submit3DAlgebra(source,'P=(k,0,0)');add3DPlot(source.scene3d,'surface3d',['x+y']);
 const target=newDoc(),entry=clone({objects:source.objects,sliders:source.algebra.sliders,geometry3d:source.scene3d.geometry,plots3d:source.scene3d.plots});restore(target,entry);
 assert.deepEqual(target.objects,source.objects);assert.deepEqual(target.algebra,source.algebra);assert.deepEqual(target.scene3d,source.scene3d);assert.equal(target.nextId,source.nextId);validateDoc(target);
 assert.deepEqual(resolveGeometry3D(target.scene3d.geometry,scalarValues(target)).get('g1').xyz,[2,0,0]);
});
test('restoration refuses conflicting spatial names or identities in either direction',()=>{
 const a=newDoc();submit3DAlgebra(a,'P=(0,0,0)');const b=newDoc();createSlider(b,'P');const c=newDoc();createSlider(c,'g1');
 for(const [doc,entry] of [[a,{objects:[],sliders:b.algebra.sliders}],[a,{objects:[],sliders:c.algebra.sliders}],[b,{objects:[],geometry3d:a.scene3d.geometry}],[c,{objects:[],geometry3d:a.scene3d.geometry}],[newDoc(),{objects:[],geometry3d:a.scene3d.geometry,sliders:b.algebra.sliders}]]){
  const before=JSON.stringify(doc);assert.throws(()=>restore(doc,entry),/already used/);assert.equal(JSON.stringify(doc),before);
 }
});
test('changed dependency or malformed final component leaves counters and previous valid objects intact',()=>{
 const d=newDoc();submit3DAlgebra(d,'P=(0,0,0)');submit3DAlgebra(d,'Q=(1,0,0)');const seg=submit3DAlgebra(d,'L=Segment(P,Q)');const entry={objects:[],geometry3d:[clone(seg)],spatialDependencies:clone(d.scene3d.geometry.slice(0,2))};d.scene3d.geometry.pop();d.scene3d.geometry[0].xyzExpr=['2','0','0'];const before=JSON.stringify(d);assert.throws(()=>restore(d,entry),/defining objects or sliders changed/);assert.equal(JSON.stringify(d),before);
 const source=newDoc();const p=command(source,'A=(1,2)');const plot=add3DPlot(source.scene3d,'surface3d',['x+y']);plot.opacity=2;
 for(const bad of [{objects:[p],plots3d:[plot]},{objects:[p],sliders:null},{objects:[],detachedDependencies:true}]){assert.throws(()=>restore(d,bad));assert.equal(JSON.stringify(d),before);}
});
