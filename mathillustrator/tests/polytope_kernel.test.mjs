import test from 'node:test';
import assert from 'node:assert/strict';
import {convexPolytope,MAX_POLYTOPE_POINTS} from '../src/geometry3d_polytope.mjs';
import {spatialPolyhedralSection} from '../src/geometry3d_solids.mjs';
const cube=Array.from({length:8},(_,i)=>[i&1,(i>>1)&1,(i>>2)&1]);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b)),`${a} != ${b}`);
function check(p,v,e,f,a,vol){const h=convexPolytope(p);assert.ok(h);assert.deepEqual([h.vertices.length,h.edges.length,h.faces.length],[v,e,f]);near(h.surfaceArea,a);near(h.volume,vol);return h;}
test('cube merges facets and ignores interior, edge and face points',()=>{const h=check([...cube,[.5,.5,.5],[.5,0,0],[.5,.5,0],cube[0]],8,12,6,6,1);assert.ok(h.faces.every(f=>f.length===4));const s=spatialPolyhedralSection(h,{origin:[0,0,.5],normal:[0,0,1]});assert.equal(s.vertices.length,4);near(s.area,1);});
test('tetrahedron',()=>check([[0,0,0],[1,0,0],[0,1,0],[0,0,1]],4,6,4,(3+Math.sqrt(3))/2,1/6));
test('octahedron',()=>check([[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],6,12,8,4*Math.sqrt(3),4/3));
test('translation, scaling and permutation',()=>{for(const scale of [1e-6,1,1e5]){const p=[...cube].reverse().map(q=>q.map(x=>scale*(x+3)));const h=convexPolytope(p);assert.ok(h);assert.equal(h.faces.length,6);near(h.volume/scale**3,1);near(h.surfaceArea/scale**2,6);}});
test('invalid and degenerate inputs recover on valid input',()=>{for(const p of [[],cube.map(([x,y])=>[x,y,0]),cube.map(([x,y,z])=>[x,y,z*1e-13]),[...cube,[NaN,0,0]],Array.from({length:MAX_POLYTOPE_POINTS+1},()=>[0,0,0])])assert.equal(convexPolytope(p),null);assert.ok(convexPolytope(cube));});
test('seeded point clouds have closed Euler topology and contain every source point',()=>{let seed=17;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/2**32;for(let t=0;t<40;t++){const p=Array.from({length:16},()=>[rnd(),rnd(),rnd()]);const h=convexPolytope(p);assert.ok(h,`cloud ${t}`);assert.equal(h.vertices.length-h.edges.length+h.faces.length,2);for(const f of h.faces){const [a,b,c]=f.map(i=>h.vertices[i]);const u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];for(const q of p)assert.ok(n.reduce((s,x,i)=>s+x*(q[i]-a[i]),0)<1e-9);}}});

import {regularSolid,REGULAR_SOLID_KINDS} from '../src/geometry3d_polytope.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {submit3DAlgebra,spatialConstructionExpression,applySpatialConstructionExpression} from '../src/construction_expression3d.mjs';
test('five Platonic solids have equal edges, circumradii, correct topology and recover from degeneration',()=>{
 const expected=[[4,6,4],[8,12,6],[6,12,8],[20,30,12],[12,30,20]];
 for(const [i,kind] of REGULAR_SOLID_KINDS.entries()){
  const o=[2,3,4],a=[3,5,6],b=[4,3,5],h=regularSolid([o,a,b],kind);assert.ok(h,kind);
  assert.deepEqual([h.vertices.length,h.edges.length,h.faces.length],expected[i]);
  const dist=(p,q)=>Math.hypot(...p.map((x,i)=>x-q[i]));const length=dist(...h.edges[0].map(j=>h.vertices[j]));
  for(const p of h.vertices)near(dist(p,o),dist(a,o));for(const e of h.edges)near(dist(...e.map(j=>h.vertices[j])),length);
  assert.ok(h.vertices.some(p=>dist(p,a)<1e-8));assert.equal(regularSolid([o,a,a],kind),null);
 }
});
test('regular solid subtype round trips through algebra, edits and chained transformations',()=>{
 const doc={scene3d:{geometry:[]},algebra:{sliders:[]}};
 for(const s of ['O=(0,0,0)','A=(0,0,2)','B=(1,0,0)','P=RegularSolid(O,A,B,kind="dodecahedron")','V=Vector(O,A)','Q=Translate(P,V)','R=Dilate(Q,O,amount=2)'])submit3DAlgebra(doc,s);
 const objs=doc.scene3d.geometry,p=objs[3];assert.equal(spatialConstructionExpression(doc,p),'RegularSolid(O, A, B, kind="dodecahedron")');
 let h=resolveGeometry3D(JSON.parse(JSON.stringify(objs)));assert.equal(h.get(objs[5].id).faces.length,12);near(h.get(objs[6].id).volume,h.get(p.id).volume*8);
 applySpatialConstructionExpression(doc,p.id,'RegularSolid(O,A,B,kind="cube")');h=resolveGeometry3D(objs);assert.equal(h.get(objs[6].id).faces.length,6);
 assert.throws(()=>applySpatialConstructionExpression(doc,p.id,'RegularSolid(O,A,B,kind="invalid")'));
});

import {newDoc,validateDoc} from '../src/model.mjs';
import {captureSpatialSelection,pasteSpatialSelection} from '../src/spatial_clipboard.mjs';
import {spatialTranslationPlan} from '../src/spatial_interaction.mjs';
test('polytope and regular solid survive clipboard, section, measurements and degeneracy recovery',()=>{
 const d=newDoc();for(const s of ['O=(0,0,0)','A=(2,0,0)','B=(0,2,0)','C=(0,0,2)','P=Polytope(O,A,B,C)','R=RegularSolid(O,A,B,kind="cube")','U=(0,0,0.5)','V=(1,0,0.5)','W=(0,1,0.5)','H=Plane(U,V,W)'])submit3DAlgebra(d,s);
 const objs=d.scene3d.geometry;const [p,r]=objs.slice(4,6);const h=resolveGeometry3D(objs);for(const o of [p,r]){assert.ok(spatialPolyhedralSection(h.get(o.id),h.get(objs[9].id)));assert.ok(h.get(o.id).volume>0);assert.ok(spatialTranslationPlan(objs,o.id));}
 const clip=captureSpatialSelection(d,[p.id,r.id]);const ids=pasteSpatialSelection(d,clip);assert.equal(ids.length,2);validateDoc(JSON.parse(JSON.stringify(d)));const resolved=resolveGeometry3D(d.scene3d.geometry);assert.equal(resolved.get(ids[1]).faces.length,6);near(resolved.get(ids[0]).volume,h.get(p.id).volume);
 const c=objs[3];c.xyz=[0,0,0];assert.equal(resolveGeometry3D(objs).get(p.id),null);c.xyz=[0,0,2];assert.ok(resolveGeometry3D(objs).get(p.id));
});
