import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCamera,newScene3D,add3DPlot,project3DScene,create3DProjectionTask} from '../src/plot3d.mjs';
import {projectedFaceHit,opaquePointOcclusion} from '../src/geometry3d_depth.mjs';
const bounds=(a,b)=>Object.fromEntries(['x','y','z'].flatMap(k=>[[k+'Min',a],[k+'Max',b]]));
const options={yaw:0,pitch:0,zoom:1,projection:'orthographic'};
for(const [a,b] of [[-1e308,1e308],[1e308,1.6e308]])test(`finite extreme camera bounds ${a}, ${b}`,()=>{
 const camera=makeCamera(bounds(a,b),options,800,600);
 const low=camera.project([a,a,a]),high=camera.project([b,b,b]);
 for(const [actual,expected] of [[low,[208,492,-1]],[high,[592,108,1]]]){assert.ok(actual);actual.forEach((v,i)=>assert.ok(Math.abs(v-expected[i])<1e-9));}
});
test('clipping across an overflowing finite camera-space depth difference',()=>{
 const camera=makeCamera(bounds(-1,1),{...options,projection:'perspective'},800,600);
 const p=camera.projectPrimitive([[0,-1e308,0],[0,1e308,0]]);
 assert.equal(p.length,2);assert.deepEqual(p[1],[400,300,3]);
});
test('face picking rejects invalid perspective depth and invalid coordinates',()=>{
 const face=[[0,0,1],[100,0,1],[0,100,1]];
 assert.ok(Math.abs(projectedFaceHit(face,20,20,true)[2]-1)<1e-12);
 for(const z of [3.5,4,Infinity,NaN])assert.equal(projectedFaceHit([[0,0,z],...face.slice(1)],20,20,true),null);
 for(const x of [NaN,Infinity,-Infinity])assert.equal(projectedFaceHit(face,x,20,false),null);
 assert.equal(projectedFaceHit([null,...face.slice(1)],20,20,false),null);
});
test('translucent crossings do not hide geometry and cooperative ordering agrees with export',()=>{
 const s=newScene3D();s.options.detail=8;
 const a=add3DPlot(s,'surface3d',['x']);a.opacity=.4;
 const b=add3DPlot(s,'surface3d',['-x']);b.opacity=.6;
 for(const projection of ['perspective','orthographic']){
  s.options.projection=projection;
  const result=project3DScene(s,800,600),task=create3DProjectionTask(s,800,600);while(!task.done)task.step(10);
  assert.ok(result.faces.length);assert.deepEqual(task.result.primitives,result.primitives);
  const hidden=opaquePointOcclusion(result.faces,800,600,projection==='perspective');
  assert.equal(hidden([400,300,-1]),false);assert.deepEqual(hidden.visibleSegments([300,300,-1],[500,300,-1]),[[[300,300,-1],[500,300,-1]]]);
  assert.ok(result.primitives.every((v,i,all)=>!i||all[i-1].depth<=v.depth));
 }
});
