import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spatialConstraintFromRay} from '../src/geometry3d_constraints.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
const a={id:'a',type:'point',xyz:[0,0,0]},b={id:'b',type:'point',xyz:[4,0,0]},c={id:'c',type:'point',xyz:[0,4,0]};
const ray=(x,y)=>({origin:[x,y,10],direction:[0,0,-1],forwardOnly:true});
const get=(type,refs)=>resolveGeometry3D([a,b,c,{id:'s',type,refs}]).get('s');
test('linear camera rays clamp segment and ray parameters',()=>{
 for(const type of ['line','ray','segment','arrow']){
  const s=get(type,['a','b']);assert.deepEqual(spatialConstraintFromRay(type,s,[],ray(1,2)),[.25]);
  assert.deepEqual(spatialConstraintFromRay(type,s,[],ray(8,2)),[type==='line'||type==='ray'?2:1]);
  assert.equal(spatialConstraintFromRay(type,s,[],{origin:[1,1,1],direction:[1,0,0]}),null);
 }
});
test('plane and circle ray mapping',()=>{
 const pts=[a.xyz,b.xyz,c.xyz];assert.deepEqual(spatialConstraintFromRay('plane',get('plane',['a','b','c']),pts,ray(1,2)),[1,2]);
 const s=get('circle',['a','b','c']);assert.deepEqual(spatialConstraintFromRay('circle',s,pts,ray(s.center[0]+1,s.center[1])),[0]);
 assert.equal(spatialConstraintFromRay('circle',s,pts,ray(...s.center)),null);
});
test('sphere ray branch continuity and outside drag',()=>{
 const s=get('sphere',['a','b']);assert.deepEqual(spatialConstraintFromRay('sphere',s,[],ray(0,0)),[0,0,1]);
 assert.deepEqual(spatialConstraintFromRay('sphere',s,[],ray(0,0),[0,0,-1]),[0,0,-1]);
 assert.deepEqual(spatialConstraintFromRay('sphere',s,[],ray(5,0)),[1,0,0]);
});

test('sphere pointer retains intrinsic branches at microscopic scales and long ray distances',()=>{
 for(const radius of [1e-200,1e-160,1e-20,1,1e6]){
  const shape={center:[0,0,0],radius},r={origin:[0,0,1e7],direction:[0,0,-1],forwardOnly:true};
  assert.deepEqual(spatialConstraintFromRay('sphere',shape,[],r),[0,0,1]);
  assert.deepEqual(spatialConstraintFromRay('sphere',shape,[],r,[0,0,-1]),[0,0,-1]);
  const miss={...r,origin:[radius*2,0,1e7]};
  assert.equal(spatialConstraintFromRay('sphere',shape,[],miss,undefined,true),null);
  assert.deepEqual(spatialConstraintFromRay('sphere',shape,[],miss),[1,0,0]);
  const tangent={...r,origin:[radius,0,1e7]};
  assert.deepEqual(spatialConstraintFromRay('sphere',shape,[],tangent),[1,0,0]);
 }
});
test('unrepresentable linear pointer parameters are rejected before mutation',()=>{
 const shape={a:[0,0,0],d:[1,0,0],length:1e-320};
 assert.equal(spatialConstraintFromRay('line',shape,[],ray(1,0)),null);
 assert.deepEqual(spatialConstraintFromRay('segment',shape,[],ray(1,0)),[1]);
});
