import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveGeometry3D,validateGeometry3D,spatialLineEndpoints} from '../src/geometry3d_model.mjs';
const point=(id,xyz)=>({id,type:'point',xyz});
const obj=(id,type,...refs)=>({id,type,refs});
const fixture=()=>[point('a',[0,0,0]),point('b',[2,0,0]),point('c',[0,2,0]),point('p',[1,1,2]),point('q',[0,0,2]),obj('l','line','a','b'),obj('plane','plane','a','b','c'),obj('vertical','plane','a','c','q'),obj('foot','perpendicularFoot','p','plane'),obj('foot2','perpendicularFoot','p','l'),obj('normal','normalPlane','p','plane'),obj('parallel','parallelThrough','p','l'),obj('perp','perpendicularThrough','p','l'),obj('hit','linePlaneIntersection','normal','plane'),obj('axis','planeIntersection','plane','vertical'),obj('cross','lineIntersection','axis','l'),obj('m','midpoint','hit','cross')];
const near=(a,b)=>assert.ok(a&&Math.hypot(...a.map((v,i)=>v-b[i]))<1e-9);
test('all relation types resolve, including mixed dependency chains and JSON persistence',()=>{
 const r=resolveGeometry3D(JSON.parse(JSON.stringify(fixture())).reverse());
 near(r.get('foot').xyz,[1,1,0]);near(r.get('foot2').xyz,[1,0,0]);near(r.get('normal').d,[0,0,1]);near(r.get('parallel').d,[1,0,0]);near(r.get('hit').xyz,[1,1,0]);near(r.get('cross').xyz,[0,0,0]);near(r.get('m').xyz,[.5,.5,0]);
 assert.ok(spatialLineEndpoints(r.get('axis'),{xMin:-3,xMax:3,yMin:-3,yMax:3,zMin:-3,zMax:3}));
});
test('degeneracy propagates and recovers after parent movement',()=>{
 const f=fixture();f[2].xyz=[1,0,0];let r=resolveGeometry3D(f);for(const id of ['plane','foot','normal','hit','axis','cross','m'])assert.equal(r.get(id),null,id);
 f[2].xyz=[0,2,0];near(resolveGeometry3D(f).get('m').xyz,[.5,.5,0]);
 f[3].xyz=[1,0,0];assert.equal(resolveGeometry3D(f).get('perp'),null);
});
test('relation references reject invalid types and cycles',()=>{
 const f=fixture();assert.throws(()=>validateGeometry3D([...f,obj('bad','normalPlane','a','l')]),/relation reference/);
 assert.throws(()=>validateGeometry3D([...f,obj('bad','parallelThrough','a','bad')]),/Cyclic/);
 assert.throws(()=>validateGeometry3D([...f,obj('bad','lineIntersection','a','l')]),/relation reference/);
});
test('constrained points on derived infinite lines use signed world distance and recover',()=>{
 const f=fixture();
 for(const id of ['normal','parallel','perp','axis'])f.push({id:`on-${id}`,type:'pointOnObject',refs:[id],parameters:[-2]});
 let r=resolveGeometry3D(f);
 for(const id of ['normal','parallel','perp','axis']){const l=r.get(id);near(r.get(`on-${id}`).xyz,l.a.map((v,i)=>v-2*l.d[i]));}
 f[2].xyz=[1,0,0];assert.equal(resolveGeometry3D(f).get('on-normal'),null);
 f[2].xyz=[0,2,0];assert.ok(resolveGeometry3D(f).get('on-normal'));
});
