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
