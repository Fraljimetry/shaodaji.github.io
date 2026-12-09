import {test} from 'node:test';
import assert from 'node:assert/strict';
import {resolveGeometry3D,validateGeometry3D} from '../src/geometry3d_model.mjs';
const fixture=()=>[
 {id:'a',type:'point',xyz:[0,0,0]},
 {id:'b',type:'point',xyz:[4,0,0]},
 {id:'s',type:'segment',refs:['a','b']},
 {id:'p',type:'pointOnObject',refs:['s'],parameters:[.25]},
 {id:'m',type:'midpoint',refs:['p','b']}
];
test('constraint is resolved before downstream point constructions',()=>{
 const a=fixture();let r=resolveGeometry3D(a.reverse());
 assert.deepEqual(r.get('p').xyz,[1,0,0]);assert.deepEqual(r.get('m').xyz,[2.5,0,0]);
 a.find(o=>o.id==='b').xyz=[0,8,0];r=resolveGeometry3D(a);
 assert.deepEqual(r.get('p').xyz,[0,2,0]);assert.deepEqual(r.get('m').xyz,[0,5,0]);
});
test('degenerate parent and descendants recover',()=>{
 const a=fixture();a[1].xyz=[0,0,0];let r=resolveGeometry3D(a);assert.equal(r.get('p'),null);assert.equal(r.get('m'),null);
 a[1].xyz=[4,0,0];assert.deepEqual(resolveGeometry3D(a).get('p').xyz,[1,0,0]);
});
test('invalid parents, parameters, missing refs and cycles are rejected',()=>{
 for(const patch of [{refs:['a']},{refs:['missing']},{parameters:[2]},{parameters:[]},{xyz:[1,0,0]},{refs:['s','a']}]){
  const a=fixture();Object.assign(a[3],patch);assert.throws(()=>validateGeometry3D(a));
 }
 const a=fixture();a[2].refs=['a','p'];assert.throws(()=>validateGeometry3D(a),/Cyclic/);
});
test('serialization and inherited dependencies preserve intrinsic parameters',()=>{
 const a=fixture();a[2].hidden=true;const b=JSON.parse(JSON.stringify(a));assert.deepEqual(resolveGeometry3D(b).get('p').xyz,[1,0,0]);
 assert.deepEqual([...validateGeometry3D(b).graph.descendants(['a'])].sort(),['a','m','p','s']);
});
