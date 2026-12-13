import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,command,validateDoc,parseExpression,append} from '../src/model.mjs';
import {createSlider,recalculateAlgebra,scalarValues} from '../src/algebra.mjs';
import {submit3DAlgebra} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {add3DPlot} from '../src/plot3d.mjs';
import {captureEditorClipboard as capture,pasteEditorClipboard as paste} from '../src/mixed_clipboard.mjs';
import {remapCurveSliders,parseImplicit,parseParametric,parseComplexExpression,parseVectorField} from '../src/plot_modes.mjs';

test('mixed planar copy remaps selected slider, retains unselected destination binding and independent caches',()=>{
 const d=newDoc();createSlider(d,'k',{value:2});createSlider(d,'m',{value:3});
 const p=command(d,'A=(k+m,2*k)'),f=command(d,'f(x)=2k+xk+m');
 const c=capture(d,2,{geometry:[p.id,f.id],sliders:['k']});
 const {geometry,sliders}=paste(d,c,{offset:0});assert.deepEqual(sliders,['k_copy1']);
 const [a,g]=geometry.map(id=>d.objects.find(o=>o.id===id));
 assert.deepEqual(a.xy,[5,4]);assert.deepEqual(a.xyExpr,['k_copy1+m','2*k_copy1']);
 assert.equal(parseExpression(g.expr,scalarValues(d))(3),13);
 d.algebra.sliders.find(s=>s.name==='k_copy1').value=4;recalculateAlgebra(d);
 assert.deepEqual(a.xy,[7,8]);assert.deepEqual(d.objects.find(o=>o.id===p.id).xy,[5,4]);assert.equal(parseExpression(g.expr,scalarValues(d))(3),23);validateDoc(d);
});
test('mixed spatial clipboard independently remaps geometry and preserves plots, undefined states and original values',()=>{
 const d=newDoc();for(const s of ['k=Slider(-2,2,1,1)','A=(1/k,0,0)','B=(0,0,0)','L=Segment(A,B)'])submit3DAlgebra(d,s);
 const plot=add3DPlot(d.scene3d,'surface3d',['x+y']);const root=d.scene3d.geometry.at(-1).id;
 const c=capture(d,3,{geometry:[root],plots:[plot.id],sliders:['k']});const r=paste(d,c);
 assert.equal(r.geometry.length,1);assert.equal(r.plots.length,1);assert.deepEqual(r.sliders,['k_copy1']);
 const copied=d.scene3d.geometry.find(o=>o.id===r.geometry[0]);assert.notEqual(copied.id,root);
 d.algebra.sliders.at(-1).value=0;const resolved=resolveGeometry3D(d.scene3d.geometry,scalarValues(d));assert.equal(resolved.get(copied.id),null);assert.ok(resolved.get(root));validateDoc(d);
 d.algebra.sliders.at(-1).value=2;assert.ok(resolveGeometry3D(d.scene3d.geometry,scalarValues(d)).get(copied.id));
});
test('plot token remapping respects shadowed independent variables, scientific notation and longest tokens',()=>{
 const names=['k','k2','x','t','z','i'],map=new Map(names.map(n=>[n,n+'_copy1']));
 const f=remapCurveSliders('xk+k2+1e-3+sin(x)',['x'],names,map);
 assert.equal(f,'x(k_copy1)+(k2_copy1)+1e-3+sin(x)');
 assert.equal(parseExpression(f,{k_copy1:2,k2_copy1:3,x_copy1:999})(0),3.001);
 const p=remapCurveSliders('tk+k2',['t'],names,map);assert.equal(parseParametric(p,'t','t',{k_copy1:2,k2_copy1:3})(2)[0],7);
 const c=remapCurveSliders('zk+i',['z','i'],names,map);assert.deepEqual(parseComplexExpression(c,{k_copy1:2})(3,4),[6,9]);
 assert.equal(parseImplicit(remapCurveSliders('xk+y',['x','y'],names,map)+'=4',{k_copy1:2})(1,2),0);
 assert.deepEqual(parseVectorField(remapCurveSliders('yk',['x','y'],names,map),'x',{k_copy1:2})(3,4),[8,3]);
});
test('slider-only snapshot remains independent of source and repeated pastes use fresh names and offsets',()=>{
 const d=newDoc();const s=createSlider(d,'s',{value:3,xy:[1,2]});s.color='#abcdef';s.locked=true;
 const c=capture(d,2,{sliders:['s']});s.value=7;
 const a=paste(d,c,{offset:1}),b=paste(d,c,{offset:0});assert.deepEqual(a.sliders,['s_copy1']);assert.deepEqual(b.sliders,['s_copy2']);
 assert.deepEqual(d.algebra.sliders.slice(1).map(x=>[x.value,x.xy,x.color,x.locked]),[[3,[2,3],'#abcdef',true],[3,[1,2],'#abcdef',true]]);
});
test('invalid mixed paste rolls back all dimensions, counters, sliders and destination binding reports',()=>{
 const d=newDoc();createSlider(d,'k',{value:2});const p=command(d,'A=(k,0)');const c=capture(d,2,{geometry:[p.id],sliders:['k']});
 const before=JSON.stringify(d),names=new Set();
 for(const bad of [{...c,sliders:[c.sliders[0],c.sliders[0]]},{...c,sliders:[{...c.sliders[0],step:0}]},{...c,content:{...c.content,roots:['o999']}}]){
  assert.throws(()=>paste(d,bad,{parameterNames:names}));assert.equal(JSON.stringify(d),before);assert.equal(names.size,0);
 }
 const target=newDoc();for(let i=0;i<64;i++)createSlider(target,'s'+i);const old=JSON.stringify(target);assert.throws(()=>paste(target,c),/Too many sliders/);assert.equal(JSON.stringify(target),old);
});
test('cross-project missing unselected binding rejects rather than silently changing mathematics',()=>{
 const d=newDoc();createSlider(d,'k',{value:2});createSlider(d,'m',{value:3});const p=command(d,'A=(k+m,0)');const c=capture(d,2,{geometry:[p.id],sliders:['k']});
 const target=newDoc(),before=JSON.stringify(target);assert.throws(()=>paste(target,c),/Undefined parameter/);assert.equal(JSON.stringify(target),before);
 createSlider(target,'m',{value:8});const r=paste(target,c);assert.deepEqual(target.objects.find(o=>o.id===r.geometry[0]).xy,[10,0]);validateDoc(target);
});

test('cross-project longest-token conflicts reject instead of changing plot meaning',()=>{
 const d=newDoc();createSlider(d,'k',{value:2});createSlider(d,'m',{value:3});const f=command(d,'f(x)=xk+m');const c=capture(d,2,{geometry:[f.id],sliders:['m']});
 const target=newDoc();createSlider(target,'k');createSlider(target,'xk');const before=JSON.stringify(target);assert.throws(()=>paste(target,c),/Cannot paste: xk has a different meaning/);assert.equal(JSON.stringify(target),before);
});

test('ordinary planar copy rejects ambiguous destination plot tokenization atomically',async()=>{
 const {captureObjectSelection,pasteObjectSelection}=await import('../src/object_clipboard.mjs');
 const source=newDoc();createSlider(source,'k',{value:2});const f=command(source,'f(x)=xk');
 const clip=captureObjectSelection(source,[f.id]);
 const target=newDoc();createSlider(target,'k',{value:3});createSlider(target,'xk',{value:9});
 const before=JSON.stringify(target);assert.throws(()=>pasteObjectSelection(target,clip),/Cannot paste: xk has a different meaning/);assert.equal(JSON.stringify(target),before);
 const compatible=newDoc();createSlider(compatible,'k',{value:4});const [id]=pasteObjectSelection(compatible,clip);assert.equal(parseExpression(compatible.objects.find(o=>o.id===id).expr,scalarValues(compatible))(3),12);
});
