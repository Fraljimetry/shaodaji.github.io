import test from 'node:test';
import assert from 'node:assert/strict';
import {newScene3D,add3DPlot,project3DScene,create3DProjectionTask} from '../src/plot3d.mjs';

for(const name of ['mixed','twosurfaces','vectors'])test(`R1210 mixed projection contract: ${name}`,()=>{
 const scene=newScene3D();
 if(name!=='vectors')add3DPlot(scene,'surface3d',['sin(x)*cos(y)']);
 if(name==='twosurfaces')add3DPlot(scene,'surface3d',['cos(x*y/2)']);
 else {const v=add3DPlot(scene,'vector3d',['x','y','z']);v.density=12;v.colorRange=true;}
 scene.options.detail=70;
 let first=true;
 for(const projection of ['orthographic','perspective'])for(const yaw of [-38,25,113]){
  Object.assign(scene.options,{projection,yaw});
  const r=project3DScene(scene,1000,700);
  assert.equal(r.limited,false);
  assert.equal(r.compositing,'average-depth');
  if(!first)assert.equal(r.evaluations,0);first=false;
  const expected=[...r.faces.map(value=>({kind:'face',value,depth:value.depth})),...r.lines.map(value=>({kind:'line',value,depth:value.depth}))].sort((a,b)=>a.depth-b.depth);
  assert.ok(expected.length>0);
  assert.deepEqual(r.primitives,expected);
  for(const f of r.faces){assert.ok(Number.isFinite(f.shade)&&f.shade>=0&&f.shade<=1);assert.ok(Math.abs(f.depth-f.points.reduce((s,p)=>s+p[2],0)/3)<1e-12);}
  for(const l of r.lines)assert.ok(Math.abs(l.depth-(l.start[2]+l.end[2])/2)<1e-12);
  const task=create3DProjectionTask(scene,1000,700);let state;
  for(let i=0;i<200000;i++){state=task.step(2);if(state.done)break;}
  assert.ok(state.done);
  for(const k of ['faces','lines','primitives','cube','compositing'])assert.deepEqual(state.result[k],r[k]);
 }
});
