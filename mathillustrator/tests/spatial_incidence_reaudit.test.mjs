import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialLinePlaneIntersection as lp,spatialPlaneIntersection as pp,spatialLineCircleIntersections as lc,spatialCircleIntersections as cc,spatialRelatedPlane as rp,spatialRelatedLine as rl} from '../src/geometry3d_relations.mjs';
const line=(a,d)=>({a,d,domain:'infinite'});
const plane=(origin,normal)=>({origin,normal});
const z=[0,0,1], c={center:[0,0,0],normal:z,radius:1};
test('near parallel lines and planes retain unique intersections',()=>{
 const e=1e-12;assert.deepEqual(lp(line([0,0,-e],[1,0,e]),plane([0,0,0],z)),{xyz:[1,0,0]});
 assert.ok(pp(plane([0,0,0],z),plane([1,0,0],[e,0,1])));
});
test('distinct parallel circle planes and transverse near misses remain disjoint',()=>{
 assert.deepEqual(cc(c,{...c,center:[.5,0,1e-12]}),[]);
 assert.deepEqual(lc(line([1+1e-12,0,-1],z),c),[]);
 assert.deepEqual(cc(c,{...c,normal:[1,0,0],radius:1+1e-12}),[]);
 assert.equal(cc(c,{...c,normal:[1,0,0]}).length,2);
});
test('small perpendicular offset remains unique and tangent plane requires incidence',()=>{
 assert.ok(rl([0,1e-12,0],line([100,0,0],[1,0,0]),'perpendicularLine'));
 assert.equal(rl([0,0,0],line([100,0,0],[1,0,0]),'perpendicularLine'),null);
 assert.equal(rp([1+1e-12,0,0],c,'tangentPlane'),null);
 assert.ok(rp([1,0,0],c,'tangentPlane'));
});
import {resolveGeometry3D,spatialRelationCandidates} from '../src/geometry3d_model.mjs';
test('coplanar circle branches coalesce and recover without duplicating new tangent points',()=>{
 const p=(id,xyz)=>({id,type:'point',xyz});
 const f=[p('a',[1,0,0]),p('b',[0,1,0]),p('c',[-1,0,0]),p('d',[2,0,0]),p('e',[1,1,0]),p('f',[0,0,0]),{id:'u',type:'circle',refs:['a','b','c']},{id:'v',type:'circle',refs:['d','e','f']}];
 const candidates=spatialRelationCandidates(f,'circleCircleIntersection',['u','v']);assert.equal(candidates.length,2);
 const shift=dx=>f.slice(3,6).forEach(o=>o.xyz[0]+=dx);shift(1);
 assert.equal(spatialRelationCandidates(f,'circleCircleIntersection',['u','v']).length,1);
 const all=[...f,...candidates];let r=resolveGeometry3D(all);assert.deepEqual(r.get(candidates[0].id),{xyz:[1,0,0]});assert.deepEqual(r.get(candidates[1].id),r.get(candidates[0].id));
 shift(1);r=resolveGeometry3D(all);assert.equal(r.get(candidates[0].id),null);assert.equal(r.get(candidates[1].id),null);
 shift(-2);r=resolveGeometry3D(JSON.parse(JSON.stringify(all)));assert.notDeepEqual(r.get(candidates[0].id),r.get(candidates[1].id));assert.ok(r.get(candidates[1].id));
});
