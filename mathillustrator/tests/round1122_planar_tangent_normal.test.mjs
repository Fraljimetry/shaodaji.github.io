import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,append,createResolver,validateDoc} from '../src/model.mjs';
import {submit2DAlgebra,constructionExpression,applyConstructionExpression} from '../src/construction_expression.mjs';
test('native tangent and normal preserve mathematical dependencies and recover',()=>{
 const d=newDoc(),f=append(d,{type:'function',name:'f',expr:'x^2'});
 const p=submit2DAlgebra(d,'P = PointOnObject(f,parameter=2,constraintMode="plotParameter")');
 const t=submit2DAlgebra(d,'T = Tangent(P)'),n=submit2DAlgebra(d,'N = Normal(P)');
 let r=createResolver(d);assert.deepEqual(r.line(t).a,[2,4]);assert.ok(Math.abs(r.line(t).d[1]/r.line(t).d[0]-4)<1e-6);assert.ok(Math.abs(r.line(n).d[1]/r.line(n).d[0]+.25)<1e-6);
 f.expr='x^3';r=createResolver(d);assert.ok(Math.abs(r.line(t).d[1]/r.line(t).d[0]-12)<1e-5);
 f.regionCondition='x<0';assert.equal(createResolver(d).line(t),null);validateDoc(d);delete f.regionCondition;
 const saved=validateDoc(JSON.parse(JSON.stringify(d)));assert.ok(createResolver(saved).line(t));assert.match(constructionExpression(d,t),/Tangent\(P\)/);
 assert.throws(()=>submit2DAlgebra(d,'Bad = Tangent(f)'));
});

import {captureObjectSelection,pasteObjectSelection} from '../src/object_clipboard.mjs';
test('expression editing, singular rejection and clipboard closure',()=>{
 const d=newDoc(),f=append(d,{type:'function',name:'f',expr:'x^2'});
 const p=submit2DAlgebra(d,'P = PointOnObject(f,parameter=2,constraintMode="plotParameter")');
 const q=submit2DAlgebra(d,'Q = PointOnObject(f,parameter=1,constraintMode="plotParameter")');
 const t=submit2DAlgebra(d,'T = Tangent(P)');
 applyConstructionExpression(d,t.id,'Tangent(Q)');assert.deepEqual(createResolver(d).line(t).a,[1,1]);
 const dest=newDoc();pasteObjectSelection(dest,captureObjectSelection(d,[t.id]),{offset:0});
 const copied=dest.objects.find(o=>o.type==='plotTangent');assert.deepEqual(createResolver(dest).line(copied).a,[1,1]);
 f.expr='abs(x-1)';assert.equal(createResolver(d).line(t),null);validateDoc(d);
 const before=JSON.stringify(d);assert.throws(()=>submit2DAlgebra(d,'Bad = Normal(Q)'));assert.equal(JSON.stringify(d),before);
});
