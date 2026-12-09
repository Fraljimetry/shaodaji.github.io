import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit3DAlgebra as add,spatialConstructionExpression as expr,applySpatialConstructionExpression as edit} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {completionCandidates,argumentContext} from '../src/input_assist.mjs';
const scene=()=>{const d=newDoc();d.settings.plot3dEnabled=true;d.scene3d.geometry=[];return d;};
test('same-type edit preserves identity, appearance, downstream references and JSON',()=>{
 const d=scene(),a=add(d,'A=(0,0,0)'),b=add(d,'B=(2,0,0)'),c=add(d,'C=(0,4,0)'),m=add(d,'M=Midpoint(A,B)'),l=add(d,'Line(M,B)');m.color='#123456';m.hidden=true;
 assert.equal(edit(d,m.id,'Midpoint(A,C)'),m);assert.deepEqual(m.refs,[a.id,c.id]);assert.equal(m.color,'#123456');assert.equal(m.hidden,true);assert.equal(l.refs[0],m.id);assert.deepEqual(resolveGeometry3D(d.scene3d.geometry).get(m.id).xyz,[0,2,0]);assert.equal(expr(validateDoc(JSON.parse(JSON.stringify(d))),m),'Midpoint(A, C)');
});
test('failed edits leave full document intact including cycles and type changes',()=>{
 const d=scene();add(d,'A=(0,0,0)');add(d,'B=(1,0,0)');const m=add(d,'M=Midpoint(A,B)');add(d,'N=Midpoint(M,A)');const before=JSON.stringify(d);
 for(const source of ['Midpoint(A,N)','Midpoint(A,M)','Midpoint(A,Z)','Line(A,B)','Midpoint(A,B,C)','Point(1,2,3)']){assert.throws(()=>edit(d,m.id,source),undefined,source);assert.equal(JSON.stringify(d),before);}
});
test('legacy names, ambiguous names and renaming retain unambiguous references',()=>{
 const d=scene(),a=add(d,'A=(0,0,0)'),b=add(d,'B=(1,0,0)'),l=add(d,'Line(A,B)');a.name='Point A';assert.equal(expr(d,l),'Line(g1, B)');assert.equal(add(d,'Segment(g1,B)').refs[0],a.id);a.name='B';assert.equal(expr(d,l),'Line(g1, g2)');a.name='Alpha';assert.equal(expr(d,l),'Line(Alpha, B)');
});
test('full-precision coordinate roundtrip and transformed object edit protection',()=>{
 const d=scene(),a=add(d,'A=(sqrt(2),1/3,pi)');const before=[...a.xyz];edit(d,a.id,expr(d,a));assert.deepEqual(a.xyz,before);assert.equal(expr(d,{...a,transform:'translatedPoint'}),null);
});
test('spatial assistant uses supported commands and spatial signatures',()=>{
 const options={kind:'algebra',dimension:'3d'};assert.ok(completionCandidates('Sp',options).some(x=>x.insert==='Sphere()'));assert.deepEqual(completionCandidates('Ell',options),[]);assert.ok(completionCandidates('Sli',options).some(x=>x.insert==='Slider()'));assert.deepEqual(argumentContext('Point(1,2,',10,options).args,['x','y','z']);assert.deepEqual(argumentContext('Circle(',7,options).args,['point A','point B','point C']);assert.deepEqual(argumentContext('Circle(',7).args,['center','point on circle']);
});
