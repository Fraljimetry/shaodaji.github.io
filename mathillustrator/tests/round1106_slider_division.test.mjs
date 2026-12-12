import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc,createResolver} from '../src/model.mjs';
import {submit2DAlgebra,constructionExpression,applyConstructionExpression} from '../src/construction_expression.mjs';
import {submit3DAlgebra,spatialConstructionExpression,applySpatialConstructionExpression} from '../src/construction_expression3d.mjs';
import {createSpatialResolutionCache} from '../src/geometry3d_model.mjs';
import {scalarValues,recalculateAlgebra} from '../src/algebra.mjs';
import {captureEditorClipboard,pasteEditorClipboard} from '../src/mixed_clipboard.mjs';
for(const dim of [2,3])test(`${dim}D slider division updates, degenerates, recovers, copies and edits`,()=>{
 const d=newDoc(),add=dim===2?submit2DAlgebra:submit3DAlgebra,edit=dim===2?applyConstructionExpression:applySpatialConstructionExpression,expr=dim===2?constructionExpression:spatialConstructionExpression;
 add(d,dim===2?'A=(0,0)':'A=(0,0,0)');add(d,dim===2?'B=(8,4)':'B=(8,4,12)');const t=add(d,'q=Slider(-1,2,0.25,0.25)'),p=add(d,'P=Divide(A,B,fraction=q)');
 const cache=createSpatialResolutionCache(),pos=()=>dim===2?createResolver(d).at(p.id):cache(d.scene3d.geometry,scalarValues(d)).get(p.id)?.xyz??null;
 assert.match(expr(d,p),/fraction="q"/);assert.deepEqual(pos(),dim===2?[2,1]:[2,1,3]);
 const set=v=>{t.value=v;recalculateAlgebra(d,{recoverUndefined:true});};
 set(1);assert.deepEqual(pos(),dim===2?[8,4]:[8,4,12]);set(2);assert.equal(pos(),null);validateDoc(JSON.parse(JSON.stringify(d)));set(0.5);assert.deepEqual(pos(),dim===2?[4,2]:[4,2,6]);
 const dest=newDoc();assert.throws(()=>pasteEditorClipboard(dest,captureEditorClipboard(d,dim,{geometry:[p.id]})));pasteEditorClipboard(dest,captureEditorClipboard(d,dim,{geometry:[p.id],sliders:["q"]}));validateDoc(dest);assert.equal(dest.algebra.sliders.length,1);
 edit(d,p.id,'Midpoint(A,B)');assert.equal(p.measureExpr,undefined);assert.equal(p.fractionExpr,undefined);set(0);assert.deepEqual(pos(),dim===2?[4,2]:[4,2,6]);
});
