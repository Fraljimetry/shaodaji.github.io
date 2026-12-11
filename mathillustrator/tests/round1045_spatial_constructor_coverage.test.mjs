import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc,SUPPORTED} from '../src/model.mjs';
import {GEOMETRY3D_TYPES,resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {submit3DAlgebra as add,spatialConstructionExpression as expr,applySpatialConstructionExpression as edit} from '../src/construction_expression3d.mjs';
import {constructionExpression} from '../src/construction_expression.mjs';
import {completionCandidates,argumentContext} from '../src/input_assist.mjs';
const definitions={Tetrahedron:'A,B,C,D',Cuboid:'A,B,C,D',Prism:'A,B,C,D',Pyramid:'A,B,E,C,D',Cylinder:'A,D,B',Cone:'A,D,B',Perpendicular:'C,L',AngleBisector:'B,A,C',PerpendicularPlane:'C,L',BisectorPlane:'A,B',Section:'T,P'};
function scene(){const d=newDoc();d.settings.plot3dEnabled=true;d.scene3d.geometry=[];for(const s of ['A=(0,0,0)','B=(2,0,0)','C=(0,2,0)','D=(0,0,2)','E=(2,2,0)','F=(0,0,1)','L=Line(A,B)'])add(d,s);add(d,'Base=Plane(A,B,C)');add(d,'P=Parallel(F,Base)');add(d,'T=Tetrahedron(A,B,C,D)');return d;}
for(const [kind,args] of Object.entries(definitions))test(kind+' create, resolve, format, edit, serialize',()=>{const d=scene(),o=add(d,`Result=${kind}(${args})`),before=structuredClone(o);assert.ok(resolveGeometry3D(d.scene3d.geometry).get(o.id));assert.match(expr(d,o),new RegExp('^'+kind+'\\('));assert.equal(edit(d,o.id,expr(d,o)),o);assert.deepEqual(o,before);const restored=validateDoc(JSON.parse(JSON.stringify(d)));assert.equal(expr(restored,restored.scene3d.geometry.find(x=>x.id===o.id)),expr(d,o));const options={kind:'algebra',dimension:'3d'};assert.ok(completionCandidates(kind,options).some(x=>x.insert===kind+'()'));assert.ok(argumentContext(kind+'(',kind.length+1,options)?.args.length);});
test('registry coverage records only explicit non-algebraic categories',()=>{assert.deepEqual(GEOMETRY3D_TYPES.filter(type=>expr({scene3d:{geometry:[]}},{type,refs:[],xyz:[0,0,0]})===null),[]);assert.deepEqual(SUPPORTED.filter(type=>constructionExpression({objects:[]},{type,refs:[],xy:[0,0],expr:'x'})===null),['freehand']);});
test('invalid edits are atomic',()=>{const d=scene(),o=add(d,'Result=Tetrahedron(A,B,C,D)'),before=JSON.stringify(d);for(const s of ['Tetrahedron(A,B,C)','Tetrahedron(A,B,C,L)','Tetrahedron(A,B,C,Result)','Cuboid(A,B,C,D)','Tetrahedron(A,B,C,D,unknown=1)']){assert.throws(()=>edit(d,o.id,s));assert.equal(JSON.stringify(d),before);}});

test('constrained spatial points preserve intrinsic coordinates and anchored frames',()=>{
 const d=scene();for(const s of ['Seg=Segment(A,B)','Circ=Circle(A,B,C)','Sph=Sphere(A,B)','Derived=BisectorPlane(A,B)'])add(d,s);
 for(const [definition,expected] of [ ['PointOnObject(Seg,0.25)',[0.5,0,0]],['PointOnObject(L,-0.5)',[-1,0,0]],['PointOnObject(Base,0.5,0.75)',[0.5,0.75,0]],['PointOnObject(Sph,0,0,1)',[0,0,2]],['PointOnObject(Circ,0)',null],['PointOnObject(Derived,0.5,0.75,nx=1,ny=0,nz=0)',null]]){
  const o=add(d,definition),old=structuredClone(o),xyz=resolveGeometry3D(d.scene3d.geometry).get(o.id)?.xyz;assert.ok(xyz,definition);if(expected)xyz.forEach((v,i)=>assert.ok(Math.abs(v-expected[i])<1e-12,definition+': '+xyz));
  edit(d,o.id,expr(d,o));assert.deepEqual(o,old);const restored=validateDoc(JSON.parse(JSON.stringify(d)));assert.equal(expr(restored,restored.scene3d.geometry.find(x=>x.id===o.id)),expr(d,o));
 }
 const options={kind:'algebra',dimension:'3d'};assert.ok(completionCandidates('PointOnObject',options).some(x=>x.insert==='PointOnObject()'));assert.ok(argumentContext('PointOnObject(',14,options)?.args.length);
});
test('constraint reparenting removes obsolete frame and rejects invalid edits atomically',()=>{
 const d=scene();add(d,'Derived=BisectorPlane(A,B)');add(d,'Seg=Segment(A,B)');const o=add(d,'Q=PointOnObject(Derived,0.5,0.75,nx=1,ny=0,nz=0)');o.color='#123456';const child=add(d,'Midpoint(Q,A)');
 edit(d,o.id,'PointOnObject(Seg,0.5)');assert.equal(o.frameNormal,undefined);assert.equal(o.color,'#123456');assert.deepEqual(resolveGeometry3D(d.scene3d.geometry).get(child.id).xyz,[0.5,0,0]);
 const before=JSON.stringify(d);for(const s of ['PointOnObject(Seg,1.1)','PointOnObject(Seg,0.5,nx=1,ny=0,nz=0)','PointOnObject(Base,0.5)','PointOnObject(Q,0.5)','PointOnObject(A,0.5)','PointOnObject(L,0.5,nx=1)','PointOnObject(L,0.5,unknown=1)','PointOnObject(L,1/0)']){assert.throws(()=>edit(d,o.id,s),s);assert.equal(JSON.stringify(d),before);}
});

test('imported nonidentifier IDs and ambiguous names retain editable expressions',()=>{
 const d=scene(),a=d.scene3d.geometry[0],b=d.scene3d.geometry[1],oldId=a.id;
 a.id='imported:point, 1';a.name='Point A';b.name=a.id;
 for(const o of d.scene3d.geometry)if(o.refs)o.refs=o.refs.map(id=>id===oldId?a.id:id);
 const m=add(d,'Midpoint("imported:point, 1",g2)');assert.equal(expr(d,m),'Midpoint("imported:point, 1", g2)');
 const p=add(d,'PointOnObject(L,0.5)');const line=d.scene3d.geometry.find(o=>o.name==='L');const lineId=line.id;line.name='Imported line';line.id='line:1';for(const o of d.scene3d.geometry)if(o.refs)o.refs=o.refs.map(id=>id===lineId?line.id:id);
 assert.equal(expr(d,p),'PointOnObject("line:1", 0.5)');
 for(const o of d.scene3d.geometry){const before=structuredClone(o);edit(d,o.id,expr(d,o));assert.deepEqual(o,before);}
 const before=JSON.stringify(d);assert.throws(()=>edit(d,m.id,'Midpoint("missing",g2)'));assert.equal(JSON.stringify(d),before);
 const restored=validateDoc(JSON.parse(before));assert.equal(expr(restored,restored.scene3d.geometry.find(o=>o.id===m.id)),expr(d,m));
});

test('quoted references disambiguate an ID that is another object name',()=>{
 const d=scene(),a=d.scene3d.geometry[0],b=d.scene3d.geometry[1];a.name='Point A';b.name=a.id;
 const o=add(d,`Midpoint(${JSON.stringify(a.id)},${b.id})`);assert.equal(expr(d,o),`Midpoint(${JSON.stringify(a.id)}, ${b.id})`);assert.throws(()=>edit(d,o.id,`Midpoint(${a.id},${b.id})`));edit(d,o.id,expr(d,o));assert.deepEqual(o.refs,[a.id,b.id]);
});
