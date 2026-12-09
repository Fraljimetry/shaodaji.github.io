import {test} from 'node:test';
import assert from 'node:assert/strict';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {spatialConstraintParameters,resolveSpatialConstraint,validSpatialConstraint} from '../src/geometry3d_constraints.mjs';
const near=(a,b)=>a.forEach((v,i)=>assert.ok(Math.abs(v-b[i])<1e-9,`${a} != ${b}`));
function shape(type,points){return resolveGeometry3D([...points.map((xyz,i)=>({id:`p${i}`,type:'point',xyz})),{id:'s',type,refs:points.map((_,i)=>`p${i}`)}]).get('s');}
for(const [type,expected] of [['line',[-1,0,0]],['ray',[0,0,0]],['segment',[0,0,0]],['arrow',[0,0,0]]])test(`${type} intrinsic parameter and domain`,()=>{
 const points=[[0,0,0],[2,0,0]],s=shape(type,points);
 const p=spatialConstraintParameters(type,s,points,[-1,3,4]);
 near(resolveSpatialConstraint(type,s,points,p).xyz,expected);
 const moved=[[1,2,3],[5,2,3]];near(resolveSpatialConstraint(type,shape(type,moved),moved,p).xyz,type==='line'?[-1,2,3]:[1,2,3]);
 assert.equal(resolveSpatialConstraint(type,null,points,p),null);
});
test('plane projection and moving frame',()=>{
 const a=[[0,0,0],[2,0,0],[0,2,0]],p=spatialConstraintParameters('plane',shape('plane',a),a,[1,3,5]);
 near(resolveSpatialConstraint('plane',shape('plane',a),a,p).xyz,[1,3,0]);
 const b=[[1,2,3],[1,4,3],[1,2,5]];near(resolveSpatialConstraint('plane',shape('plane',b),b,p).xyz,[1,3,6]);
});
test('circle projection, frame rotation and radius change',()=>{
 const a=[[1,0,0],[0,1,0],[-1,0,0]],s=shape('circle',a),p=spatialConstraintParameters('circle',s,a,[3,0,2]);
 near(resolveSpatialConstraint('circle',s,a,p).xyz,[1,0,0]);
 assert.equal(spatialConstraintParameters('circle',s,a,s.center),null);
 const b=a.map(([x,y,z])=>[2,3+2*x,4+2*y]);near(resolveSpatialConstraint('circle',shape('circle',b),b,p).xyz,[2,5,4]);
});
test('sphere radial projection and resizing',()=>{
 const a=[[0,0,0],[2,0,0]],s=shape('sphere',a),p=spatialConstraintParameters('sphere',s,a,[0,3,4]);
 near(resolveSpatialConstraint('sphere',s,a,p).xyz,[0,1.2,1.6]);
 assert.equal(spatialConstraintParameters('sphere',s,a,s.center),null);
 const b=[[1,2,3],[6,2,3]];near(resolveSpatialConstraint('sphere',shape('sphere',b),b,p).xyz,[1,5,7]);
});
test('invalid parameters rejected',()=>{
 for(const [type,p] of [['segment',[2]],['ray',[-1]],['line',[Infinity]],['plane',[1]],['circle',[NaN]],['sphere',[1,1,0]],['sphere',[0,0,0]]])assert.equal(validSpatialConstraint(type,p),false);
});
