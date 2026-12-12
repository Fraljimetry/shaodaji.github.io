import test from 'node:test';
import assert from 'node:assert/strict';
import {newScene3D,add3DPlot,project3DScene,create3DProjectionTask} from '../src/plot3d.mjs';

// Independent of historical camera fingerprints: compare settled and cooperative
// outputs under the same current camera, including cache reuse across orbits.
const cases=[
 ['surface3d',['sin(x)*cos(y)']],
 ['parametric3d',['cos(u)*sin(v)','sin(u)*sin(v)','cos(v)']],
 ['implicit3d',['x^2+y^2+z^2=4']],
 ['domain3d',['z^2+1']],
 ['vector3d',['x','y','z']]
];
const geometry=r=>({faces:r.faces,lines:r.lines,primitives:r.primitives,cube:r.cube});
for(const [kind,expr] of cases)test(`FGC current camera cooperative parity: ${kind}`,()=>{
 const scene=newScene3D(),plot=add3DPlot(scene,kind,expr);
 scene.options.detail=24;
 if(kind==='vector3d')plot.density=6;
 if(kind==='domain3d'){plot.heightMode='argument';plot.colorMode='phase';}
 for(const projection of ['orthographic','perspective']){
  scene.options.projection=projection;
  for(const yaw of [-38,25,113]){
   scene.options.yaw=yaw;
   const before=JSON.stringify(scene);
   const settled=project3DScene(scene,1000,700);
   assert.ok(settled.faces.length+settled.lines.length>0);
   const task=create3DProjectionTask(scene,1000,700);let state;
   for(let i=0;i<200000;i++){state=task.step(2);if(state.done)break;}
   assert.ok(state.done,'Cooperative task did not finish');
   assert.deepEqual(geometry(state.result),geometry(settled));
   assert.equal(state.result.evaluations,0,'Cached projection resampled');
   assert.equal(JSON.stringify(scene),before,'Projection mutated document');
  }
 }
});
