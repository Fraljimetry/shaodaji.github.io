import test from 'node:test';
import assert from 'node:assert/strict';
import {newScene3D,add3DPlot,project3DScene,create3DProjectionTask} from '../src/plot3d.mjs';
// Independent analytic oracle: fixed unit cube, horizontal plane z=0.
// No production camera helper or historical fingerprint is used.
for(const projection of ['orthographic','perspective'])test(`analytic plane and cube projection: ${projection}`,()=>{
 const scene=newScene3D();add3DPlot(scene,'surface3d',['0']);
 const bounds={xMin:-1,xMax:1,yMin:-1,yMax:1,zMin:-1,zMax:1};
 Object.assign(scene.plots[0].bounds,bounds);
 Object.assign(scene.options,{fixRegion:true,fixedBounds:bounds,detail:8,projection,zoom:1,cube:true,pitch:30});
 let shades;
 for(const yaw of [-38,25,113]){
  scene.options.yaw=yaw;
  const r=project3DScene(scene,1000,700);
  const a=yaw*Math.PI/180;
  const project=([x,y,z])=>{
   const d=-x*Math.sin(a)+y*Math.cos(a),depth=d*Math.sqrt(3)/2+z/2;
   const factor=projection==='perspective'?3.5/(3.5-depth):1;
   return [500-224*(x*Math.cos(a)+y*Math.sin(a))*factor,350+224*(d/2-z*Math.sqrt(3)/2)*factor,depth];
  };
  const near=(p,q)=>p.every((v,i)=>Math.abs(v-q[i])<1e-9);
  const corners=Array.from({length:8},(_,k)=>project([k&1?1:-1,k&2?1:-1,k&4?1:-1]));
  assert.equal(r.cube.length,12);
  let k=0;for(let i=0;i<8;i++)for(const bit of [1,2,4])if(!(i&bit)){
   assert.ok(near(r.cube[k][0],corners[i]));assert.ok(near(r.cube[k++][1],corners[i|bit]));
  }
  const vertices=Array.from({length:81},(_,i)=>project([-1+(i%9)/4,-1+Math.floor(i/9)/4,0]));
  assert.equal(r.faces.length,128);
  for(const f of r.faces){for(const p of f.points)assert.ok(vertices.some(q=>near(p,q)));assert.ok(Math.abs(f.depth-f.points.reduce((s,p)=>s+p[2],0)/3)<1e-12);}
  const current=r.faces.map(f=>f.shade).sort((a,b)=>a-b);if(shades)assert.deepEqual(current,shades);shades=current;
  for(let i=1;i<r.primitives.length;i++)assert.ok(r.primitives[i-1].depth<=r.primitives[i].depth);
  const task=create3DProjectionTask(scene,1000,700);let state;for(let i=0;i<10000;i++){state=task.step(2);if(state.done)break;}
  assert.ok(state.done);assert.deepEqual(state.result.faces,r.faces);assert.deepEqual(state.result.primitives,r.primitives);assert.equal(state.result.evaluations,0);
 }
});
