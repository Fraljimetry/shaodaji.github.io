import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit3DAlgebra as add,spatialConstructionExpression as expr,applySpatialConstructionExpression as edit} from '../src/construction_expression3d.mjs';
import {createSpatialResolutionCache,validateGeometry3D} from '../src/geometry3d_model.mjs';
import {captureEditorClipboard,pasteEditorClipboard} from '../src/mixed_clipboard.mjs';
import {scalarValues} from '../src/algebra.mjs';
test('slider sphere resolves, transforms, degenerates, recovers and round trips',()=>{
 const d=newDoc();add(d,'O=(0,0,0)');const r=add(d,'r=Slider(-1,5,0.1,2)'),s=add(d,'S=Sphere(O,radius=r)'),t=add(d,'T=Dilate(S,O,amount=2)');
 const cache=createSpatialResolutionCache(),resolve=()=>cache(d.scene3d.geometry,scalarValues(d));
 assert.equal(expr(d,s),'Sphere(O, radius="r")');assert.equal(resolve().get(t.id).radius,4);
 r.value=3;assert.equal(resolve().get(t.id).radius,6);r.value=0;assert.equal(resolve().get(s.id),null);assert.equal(resolve().get(t.id),null);r.value=1;assert.equal(resolve().get(s.id).radius,1);
 assert.equal(validateDoc(JSON.parse(JSON.stringify(d))).scene3d.geometry.find(o=>o.id===s.id).radiusExpr,'r');
 assert.throws(()=>validateGeometry3D(d.scene3d.geometry.map(o=>o===s?{...o,radius:2}:o)));
 const clip=captureEditorClipboard(d,3,{geometry:[s.id],sliders:['r']});const dest=newDoc();pasteEditorClipboard(dest,clip);const copied=dest.scene3d.geometry.find(o=>o.type==='sphere');assert.equal(cache(dest.scene3d.geometry,scalarValues(dest)).get(copied.id).radius,1);
 edit(d,s.id,'Sphere(O,radius=4)');assert.equal(s.radiusExpr,undefined);assert.equal(resolve().get(s.id).radius,4);
});
