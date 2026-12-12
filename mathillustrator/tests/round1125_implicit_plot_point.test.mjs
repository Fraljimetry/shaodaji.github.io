import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,append,createResolver,validateDoc} from '../src/model.mjs';
import {submit2DAlgebra,constructionExpression,applyConstructionExpression} from '../src/construction_expression.mjs';
import {pickPlanarPlotParameter} from '../src/plot_geometry.mjs';
import {captureObjectSelection,pasteObjectSelection} from '../src/object_clipboard.mjs';
const near=(a,b)=>assert.ok(a&&Math.hypot(...a.map((v,i)=>v-b[i]))<1e-7,`${a} != ${b}`);
test('implicit seed point, tangent and normal survive edits and domain exclusion',()=>{
 const d=newDoc(),f=append(d,{type:'implicit',name:'f',expr:'x^2+y^2=4'});
 const p=submit2DAlgebra(d,'P=PointOnObject(f,parameter=[1.9,0],constraintMode="plotParameter")');
 const t=submit2DAlgebra(d,'T=Tangent(P)'),n=submit2DAlgebra(d,'N=Normal(P)');
 let r=createResolver(d);near(r.at(p.id),[2,0]);near(r.line(t).d,[0,1]);near(r.line(n).d,[-1,0]);
 f.expr='x^2+y^2=9';r=createResolver(d);near(r.at(p.id),[3,0]);near(r.line(t).a,[3,0]);
 f.regionCondition='x<0';assert.equal(createResolver(d).at(p.id),null);assert.equal(createResolver(d).line(t),null);validateDoc(d);delete f.regionCondition;
 const saved=validateDoc(JSON.parse(JSON.stringify(d)));near(createResolver(saved).line(t).a,[3,0]);
 assert.match(constructionExpression(d,p),/parameter=\[1.9,0\]/);
 applyConstructionExpression(d,p.id,'PointOnObject(f,parameter=[0,2.9],constraintMode="plotParameter")');near(createResolver(d).at(p.id),[0,3]);
 const dest=newDoc();pasteObjectSelection(dest,captureObjectSelection(d,[t.id]),{offset:0});near(createResolver(dest).line(dest.objects.find(o=>o.type==='plotTangent')).a,[0,3]);
});
test('local implicit picking and invalid seed rollback',()=>{
 const f={type:'implicit',expr:'x^2+y^2=4'};near(pickPlanarPlotParameter(f,[0,1.9]),[0,2]);
 assert.equal(pickPlanarPlotParameter(f,[0,0]),null);assert.equal(pickPlanarPlotParameter({...f,regionCondition:'y<0'},[0,1.9]),null);
 const d=newDoc();append(d,{...f,name:'f'});const before=JSON.stringify(d);
 assert.throws(()=>submit2DAlgebra(d,'P=PointOnObject(f,parameter=[0,0],constraintMode="plotParameter")'));assert.equal(JSON.stringify(d),before);
 assert.throws(()=>submit2DAlgebra(d,'P=PointOnObject(f,parameter=1,constraintMode="plotParameter")'));
});
