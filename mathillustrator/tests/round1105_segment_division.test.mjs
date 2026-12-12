import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc,createResolver} from '../src/model.mjs';
import {submit2DAlgebra,constructionExpression,applyConstructionExpression} from '../src/construction_expression.mjs';
import {submit3DAlgebra,spatialConstructionExpression,applySpatialConstructionExpression} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
for(const dim of [2,3])test(`${dim}D segment division: construction, dependency, editing, validation`,()=>{
 const d=newDoc(),add=dim===2?submit2DAlgebra:submit3DAlgebra,edit=dim===2?applyConstructionExpression:applySpatialConstructionExpression,expr=dim===2?constructionExpression:spatialConstructionExpression;
 const a=add(d,dim===2?'A=(0,0)':'A=(0,0,0)'),b=add(d,dim===2?'B=(8,4)':'B=(8,4,12)'),p=add(d,'P=Divide(A,B,fraction=0.25)');
 const pos=()=>dim===2?createResolver(d).at(p.id):resolveGeometry3D(d.scene3d.geometry).get(p.id).xyz;
 assert.deepEqual(pos(),dim===2?[2,1]:[2,1,3]);assert.match(expr(d,p),/fraction=0.25/);
 validateDoc(JSON.parse(JSON.stringify(d)));
 edit(d,b.id,dim===2?'(12,8)':'(12,8,16)');assert.deepEqual(pos(),dim===2?[3,2]:[3,2,4]);
 edit(d,p.id,'Midpoint(A,B)');assert.equal(p.fraction,undefined);assert.deepEqual(pos(),dim===2?[6,4]:[6,4,8]);
 const before=JSON.stringify(d);assert.throws(()=>edit(d,p.id,'Divide(A,B,fraction=2)'));assert.equal(JSON.stringify(d),before);
});
import {captureEditorClipboard,pasteEditorClipboard} from '../src/mixed_clipboard.mjs';
for(const dim of [2,3])test(`${dim}D division clipboard and constant formula`,()=>{
 const d=newDoc(),add=dim===2?submit2DAlgebra:submit3DAlgebra;
 add(d,dim===2?'A=(0,0)':'A=(0,0,0)');add(d,dim===2?'B=(9,6)':'B=(9,6,12)');const p=add(d,'P=Divide(A,B,fraction=1/3)');
 const clip=captureEditorClipboard(d,dim,{geometry:[p.id]});const dest=newDoc();pasteEditorClipboard(dest,clip);validateDoc(dest);
 const copy=(dim===2?dest.objects:dest.scene3d.geometry).find(o=>o.type==='midpoint');assert.equal(copy.fraction,1/3);assert.equal(copy.refs.length,2);
 const position=dim===2?createResolver(dest).at(copy.id):resolveGeometry3D(dest.scene3d.geometry).get(copy.id).xyz;
 const objects=dim===2?dest.objects:dest.scene3d.geometry;
 const coords=copy.refs.map(id=>dim===2?createResolver(dest).at(id):resolveGeometry3D(objects).get(id).xyz);
 assert.ok(position.every((v,i)=>Math.abs(v-(coords[0][i]*2/3+coords[1][i]/3))<1e-9));
});
