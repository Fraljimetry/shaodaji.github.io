import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spatialConstraintFromRay,sphereConstraintAngles,sphereConstraintDirection,validSpatialConstraint} from '../src/geometry3d_constraints.mjs';
const sphere={center:[0,0,0],radius:2};
const ray=x=>({origin:[x,0,10],direction:[0,0,-1],forwardOnly:true});
test('sphere interior creation requires real intersection, dragging may extrapolate',()=>{
 assert.deepEqual(spatialConstraintFromRay('sphere',sphere,[],ray(0),undefined,true),[0,0,1]);
 assert.equal(spatialConstraintFromRay('sphere',sphere,[],ray(3),undefined,true),null);
 assert.deepEqual(spatialConstraintFromRay('sphere',sphere,[],ray(3)),[1,0,0]);
});
test('spherical angle conversion preserves unit directions including poles',()=>{
 for(const a of [-Math.PI,-1,0,1,Math.PI])for(const e of [-Math.PI/2,-.5,0,.5,Math.PI/2]){
  const p=sphereConstraintDirection(a,e);assert.ok(validSpatialConstraint('sphere',p));
  const q=sphereConstraintDirection(...sphereConstraintAngles(p));assert.ok(Math.hypot(...p.map((v,i)=>v-q[i]))<1e-12);
 }
 assert.equal(sphereConstraintDirection(0,2),null);
 assert.equal(sphereConstraintDirection(Infinity,0),null);
});
