import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,command,createResolver,validateDoc,append,clone} from '../src/model.mjs';
import {createSlider,recalculateAlgebra,scalarValues} from '../src/algebra.mjs';
import {r50SourceShape,r50Shape} from '../src/geometry_round50.mjs';
import {createSemanticConstruction} from '../src/construction_expression.mjs';
import {captureEditorClipboard,pasteEditorClipboard} from '../src/mixed_clipboard.mjs';
import {restoreDeletedEntry} from '../src/trash_restore.mjs';
import {submit3DAlgebra} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
const live=d=>recalculateAlgebra(d,{recoverUndefined:true});
const setup=()=>{const d=newDoc();const s=createSlider(d,'t',{min:-2,max:2,step:1,value:1});return [d,s];};
const lookup=(d,id)=>d.objects.find(o=>o.id===id);

test('all four programmable planar numeric families recover without stale caches or partial geometry',()=>{
 const [d,t]=setup(),o=command(d,'O=(0,0)'),a=command(d,'A=(t,2)'),b=command(d,'B=(1/t,0)'),g=command(d,'G=(0,2)'),h=command(d,'H=(2,2)');
 const line=command(d,'L=Segment(O,B)'),mid=command(d,'M=Midpoint(O,B)'),circle=command(d,'C=Circle(O,B)'),poly=command(d,'Q=Polygon(O,B,H,G)'),path=command(d,'V=Polyline(O,B,H,G)');
 const length=command(d,'F=FixedLength(O,G,t)'),angle=command(d,'E=FixedAngle(O,G,1/t)'),rotation=command(d,'R=Rotate(G,O,1/t)'),dilation=command(d,'D=Dilate(G,O,t)');
 const transformed=command(d,'W=Rotate(Q,O,0.1)');
 const initial=createResolver(d);assert.ok(initial.at(b.id));assert.ok(initial.line(line));assert.ok(initial.circle(circle));assert.ok(r50Shape(transformed,initial).length);validateDoc(d);
 t.value=0;live(d);const r=createResolver(d);
 assert.deepEqual(a.xy,[0,2]);assert.equal(b.xy,null);assert.equal(length.length,null);assert.equal(angle.angle,null);assert.equal(rotation.amount,null);assert.equal(dilation.amount,null);
 assert.equal(r.at(b.id),null);assert.equal(r.at(mid.id),null);assert.equal(r.line(line),null);assert.equal(r.circle(circle),null);assert.equal(r.line(length),null);assert.equal(r.at(rotation.id),null);assert.equal(r.at(dilation.id),null);
 for(const obj of [poly,path,transformed,angle])assert.deepEqual(r50SourceShape(obj,r),[],obj.name);
 for(const side of d.objects.filter(x=>x.edgeOf===poly.id&&x.refs.includes(b.id)))assert.equal(r.line(side),null);
 const serialized=JSON.parse(JSON.stringify(d));assert.deepEqual(validateDoc(serialized).objects,serialized.objects);
 t.value=2;live(d);const recovered=createResolver(d);assert.deepEqual(b.xy,[.5,0]);assert.deepEqual(recovered.at(mid.id),[.25,0]);assert.ok(recovered.line(line));assert.ok(recovered.circle(circle));assert.equal(length.length,2);assert.equal(angle.angle,.5);assert.equal(rotation.amount,.5);assert.equal(dilation.amount,2);assert.ok(r50Shape(transformed,recovered).length);validateDoc(d);
});

test('valid scalar coordinates can lose and regain an intersection and downstream midpoint',()=>{
 const [d,t]=setup();t.value=0;const o=command(d,'O=(0,0)'),a=command(d,'A=(1,0)'),p=command(d,'P=(-2,t)'),q=command(d,'Q=(2,t)'),c=command(d,'C=Circle(O,A)'),l=command(d,'L=Line(P,Q)');
 const x=append(d,{type:'circleIntersection',refs:[l.id,c.id],branch:1,name:'X'}),m=command(d,'M=Midpoint(O,X)');
 assert.deepEqual(createResolver(d).at(x.id),[1,0]);
 for(const value of [2,0,-2,0]){t.value=value;live(d);const r=createResolver(d);validateDoc(d);assert.deepEqual(r.at(x.id),value===0?[1,0]:null);assert.deepEqual(r.at(m.id),value===0?[.5,0]:null);}
});

test('undefined caches are validated against formulas, not trusted from serialized input',()=>{
 const [d,t]=setup();const a=command(d,'A=(1/t,0)'),o=command(d,'O=(0,0)'),g=command(d,'G=(0,2)'),f=command(d,'F=FixedLength(O,G,t)');
 const corrupt=(mutate)=>{const copy=clone(d);mutate(copy);assert.throws(()=>validateDoc(copy));};
 corrupt(c=>lookup(c,a.id).xy=null);corrupt(c=>lookup(c,f.id).length=null);
 t.value=0;live(d);validateDoc(d);
 corrupt(c=>lookup(c,a.id).xy=[1,0]);corrupt(c=>lookup(c,f.id).length=1);
 corrupt(c=>lookup(c,a.id).xyExpr=['missing','0']);corrupt(c=>lookup(c,a.id).xyExpr=['1/0','0']);
 corrupt(c=>lookup(c,a.id).xyExpr=['1/t','sqrt(']);corrupt(c=>lookup(c,f.id).refs=[o.id,'o999']);
 corrupt(c=>lookup(c,f.id).refs=[o.id,f.id]);
 const staticPoint=clone(d);lookup(staticPoint,o.id).xy=null;assert.throws(()=>validateDoc(staticPoint));
});

test('structural errors remain atomic during live recalculation even after a valid staged change',()=>{
 const [d,t]=setup();const a=command(d,'A=(t,0)'),b=command(d,'B=(1/t,0)');t.value=0;
 for(const invalid of ['1/t+missing','1/t+','1/0','1/t+unknown(2)']){
  b.xyExpr=[invalid,'0'];const before=clone(d.objects);assert.throws(()=>live(d));assert.deepEqual(d.objects,before);assert.deepEqual(a.xy,[1,0]);
 }
 b.xyExpr=['1/t','0'];live(d);assert.deepEqual(a.xy,[0,0]);assert.equal(b.xy,null);validateDoc(d);
});

test('domain failures from nested functions, coordinate limit and measurement limit recover explicitly',()=>{
 const [d,t]=setup();const a=command(d,'A=(sign(log(t)),0)'),b=command(d,'B=(1000000/t,0)'),c=command(d,'C=(mod(1,t),0)');
 t.value=0;live(d);for(const obj of [a,b,c])assert.equal(obj.xy,null);validateDoc(d);
 t.value=2;live(d);assert.deepEqual(a.xy,[1,0]);assert.deepEqual(b.xy,[500000,0]);assert.deepEqual(c.xy,[1,0]);
});

test('undefined planar states remain copyable, independently driven and restorable',()=>{
 const [d,t]=setup();const a=command(d,'A=(1/t,0)');t.value=0;live(d);
 const clip=captureEditorClipboard(d,2,{geometry:[a.id],sliders:['t']});const copied=pasteEditorClipboard(d,clip,{offset:0});
 const point=lookup(d,copied.geometry[0]);assert.equal(point.xy,null);assert.deepEqual(point.xyExpr,['1/t_copy1','0']);
 d.algebra.sliders.find(s=>s.name==='t_copy1').value=2;live(d);assert.equal(lookup(d,a.id).xy,null);assert.deepEqual(point.xy,[.5,0]);
 const removed=clone(lookup(d,a.id));d.objects=d.objects.filter(o=>o.id!==a.id);restoreDeletedEntry(d,{objects:[removed]});assert.equal(lookup(d,a.id).xy,null);d.algebra.sliders.find(s=>s.name==='t').value=1;live(d);assert.deepEqual(lookup(d,a.id).xy,[1,0]);validateDoc(d);
});

test('a singular planar dependency no longer blocks the shared spatial slider',()=>{
 const [d,t]=setup();const a=command(d,'A=(1/t,0)');const p=submit3DAlgebra(d,'P=(t,1/t,0)');
 t.value=0;live(d);validateDoc(d);assert.equal(a.xy,null);assert.equal(resolveGeometry3D(d.scene3d.geometry,scalarValues(d)).get(p.id),null);
 t.value=-1;live(d);validateDoc(d);assert.deepEqual(a.xy,[-1,0]);assert.deepEqual(resolveGeometry3D(d.scene3d.geometry,scalarValues(d)).get(p.id).xyz,[-1,-1,0]);
});

test('new semantic construction still rejects an invalid dynamic intersection branch',()=>{
 const [d,t]=setup();t.value=0;command(d,'O=(0,0)');command(d,'A=(1,0)');command(d,'P=(-2,t+2)');command(d,'Q=(2,t+2)');command(d,'C=Circle(O,A)');command(d,'L=Line(P,Q)');
 const before=clone(d);assert.throws(()=>createSemanticConstruction(d,'X=CircleIntersection(L,C,branch=1)'),/undefined/);assert.deepEqual(d,before);
});
