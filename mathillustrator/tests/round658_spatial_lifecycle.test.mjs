import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveGeometry3D,validateGeometry3D,spatialRelationCandidates} from '../src/geometry3d_model.mjs';
const p=(id,xyz)=>({id,type:'point',xyz});
const o=(id,type,...refs)=>({id,type,refs});
const fixture=()=>[p('c',[0,0,0]),p('r',[1,0,0]),p('y',[0,1,0]),p('a',[-2,1,0]),p('b',[2,1,0]),o('s','sphere','c','r'),o('circle','circle','r','y', 'q'),p('q',[-1,0,0]),o('l','line','a','b')];
for(const [type,parent] of [['lineSphereIntersection','s'],['lineCircleIntersection','circle']])test(`${type}: tangent creation has one point, existing branches survive coalescence`,()=>{
 const f=fixture();const tangent=spatialRelationCandidates(f,type,['l',parent]);assert.deepEqual(tangent.map(x=>x.branch),[0]);
 f[3].xyz[1]=f[4].xyz[1]=0;const two=spatialRelationCandidates(f,type,['l',parent]);assert.deepEqual(two.map(x=>x.branch),[0,1]);
 const all=[...f,...two];f[3].xyz[1]=f[4].xyz[1]=1;const r=resolveGeometry3D(all);assert.deepEqual(r.get(two[0].id),r.get(two[1].id));
 f[3].xyz[1]=f[4].xyz[1]=2;assert.equal(resolveGeometry3D(all).get(two[1].id),null);
 f[3].xyz[1]=f[4].xyz[1]=0;assert.notDeepEqual(resolveGeometry3D(all).get(two[0].id),resolveGeometry3D(all).get(two[1].id));
});
test('1000-object reversed dependency chain, JSON roundtrip and missing-parent rejection',()=>{
 const objects=[p('a',[0,0,0]),p('b',[2,0,0]),o('v','arrow','a','b')];
 for(let i=0;i<997;i++)objects.push(o(`t${i}`,'translatedPoint',i?`t${i-1}`:'a','v'));
 const reversed=objects.reverse(),json=JSON.stringify(reversed);const r=resolveGeometry3D(reversed);assert.deepEqual(r.get('t996').xyz,[1994,0,0]);assert.deepEqual(resolveGeometry3D(JSON.parse(json)),r);assert.equal(JSON.stringify(reversed),json);
 assert.throws(()=>validateGeometry3D(reversed.filter(x=>x.id!=='t500')),/Missing/);
 const a=reversed.find(x=>x.id==='a'),b=reversed.find(x=>x.id==='b');b.xyz=[...a.xyz];assert.equal(resolveGeometry3D(reversed).get('t996'),null);b.xyz=[2,0,0];assert.deepEqual(resolveGeometry3D(reversed).get('t996').xyz,[1994,0,0]);
});
