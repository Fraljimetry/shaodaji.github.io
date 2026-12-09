import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveGeometry3D,validateGeometry3D} from '../src/geometry3d_model.mjs';
import {spatialConstructionPaths} from '../src/geometry3d_constructions.mjs';
const p=(id,xyz)=>({id,type:'point',xyz});
const o=(id,type,...refs)=>({id,type,refs});
const fixture=()=>[p('c',[0,0,0]),p('r',[1,0,0]),p('a',[0,0,0]),p('b',[2,0,0]),p('y',[0,1,0]),p('d',[1,0,0]),p('e',[2,0,0]),o('s','sphere','c','r'),o('s2','sphere','d','e'),o('l','ray','a','b'),o('plane','plane','c','r','y'),o('section','planeSphereCircle','plane','s'),o('section2','sphereSphereCircle','s','s2'),{...o('lo','lineSphereIntersection','l','s'),branch:0},{...o('hi','lineSphereIntersection','l','s'),branch:1},{...o('circleHit','lineCircleIntersection','l','section'),branch:1},o('m','midpoint','hi','circleHit')];
test('branch identity survives domain filtering and parent motion',()=>{
 const f=fixture();let r=resolveGeometry3D(f);assert.equal(r.get('lo'),null);assert.deepEqual(r.get('hi').xyz,[1,0,0]);assert.deepEqual(r.get('m').xyz,[1,0,0]);
 f[2].xyz=[-2,0,0];r=resolveGeometry3D(f);assert.deepEqual(r.get('lo').xyz,[-1,0,0]);assert.deepEqual(r.get('hi').xyz,[1,0,0]);
 f[2].xyz=[-2,1,0];f[3].xyz=[2,1,0];r=resolveGeometry3D(f);assert.deepEqual(r.get('lo').xyz,[0,1,0]);assert.deepEqual(r.get('hi').xyz,[0,1,0]);
 f[2].xyz=[-2,2,0];f[3].xyz=[2,2,0];r=resolveGeometry3D(f);assert.equal(r.get('hi'),null);assert.equal(r.get('m'),null);
});
test('derived circles retain type through tangency and JSON round trip',()=>{
 const f=fixture();let r=resolveGeometry3D(JSON.parse(JSON.stringify(f)));assert.equal(r.get('section').radius,1);assert.equal(spatialConstructionPaths('sphereSphereCircle',r.get('section2')).length,1);
 f[5].xyz=[2,0,0];f[6].xyz=[3,0,0];assert.equal(resolveGeometry3D(f).get('section2'),null);
 f[5].xyz=[1,0,0];f[6].xyz=[2,0,0];assert.ok(resolveGeometry3D(f).get('section2'));
});
test('branch validation rejects missing, invalid and unexpected values',()=>{
 const f=fixture(),lo=f.find(x=>x.id==='lo');delete lo.branch;assert.throws(()=>validateGeometry3D(f),/branch/);lo.branch=2;assert.throws(()=>validateGeometry3D(f),/branch/);lo.branch=0;f[0].branch=0;assert.throws(()=>validateGeometry3D(f),/branch/);
});

test('interactive candidates retain all valid branches and unique IDs',async()=>{
 const {spatialRelationCandidates}=await import('../src/geometry3d_model.mjs');
 const f=fixture();assert.deepEqual(spatialRelationCandidates(f,'lineSphereIntersection',['l','s']).map(o=>o.branch),[1]);
 f[2].xyz=[-2,0,0];const candidates=spatialRelationCandidates(f,'lineSphereIntersection',['l','s']);
 assert.deepEqual(candidates.map(o=>o.branch),[0,1]);assert.notEqual(candidates[0].id,candidates[1].id);
 assert.equal(spatialRelationCandidates(f,'planeSphereCircle',['plane','s']).length,1);
 f[2].xyz=[-2,2,0];f[3].xyz=[2,2,0];assert.equal(spatialRelationCandidates(f,'lineSphereIntersection',['l','s']).length,0);
});
test('points constrained to both derived circle types lie on the section',()=>{
 const f=fixture();for(const parent of ['section','section2'])f.push({id:`p-${parent}`,type:'pointOnObject',refs:[parent],parameters:[.7]});
 const r=resolveGeometry3D(f);for(const parent of ['section','section2']){
  const c=r.get(parent),p=r.get(`p-${parent}`).xyz.map((v,i)=>v-c.center[i]);
  assert.ok(Math.abs(Math.hypot(...p)-c.radius)<1e-10);assert.ok(Math.abs(p.reduce((s,v,i)=>s+v*c.normal[i],0))<1e-10);
 }
});
