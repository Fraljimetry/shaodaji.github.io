import test from 'node:test';
import assert from 'node:assert/strict';
import {newScene3D,add3DPlot,project3DScene,scene3DBounds} from '../src/plot3d.mjs';

// Independent inverse projection: undo perspective, pitch, yaw, then normalization.
// This verifies world geometry rather than endorsing a new renderer fingerprint.
import {inverse,sub,cross} from './projection_world_oracle_helpers.mjs';
const cases=[
 ['surface3d',['sin(x)*cos(y)'],p=>Math.abs(p[2]-Math.sin(p[0])*Math.cos(p[1])),1e-9],
 ['parametric3d',['cos(u)*sin(v)','sin(u)*sin(v)','cos(v)'],p=>Math.abs(p.reduce((s,x)=>s+x*x,0)-1),1e-9],
 ['implicit3d',['x^2+y^2+z^2=4'],p=>Math.abs(p.reduce((s,x)=>s+x*x,0)-4),.04],
];
for(const [kind,expr,residual,tolerance] of cases)test(`R1208 independent world geometry and light: ${kind}`,()=>{
 const scene=newScene3D();add3DPlot(scene,kind,expr);scene.options.detail=48;
 const b=scene3DBounds(scene);let count;
 for(const projection of ['orthographic','perspective'])for(const yaw of [-38,25,113]){
  Object.assign(scene.options,{projection,yaw});const r=project3DScene(scene,1000,700);
  assert.ok(r.faces.length>0);assert.equal(r.limited,false);
  if(count!==undefined){assert.equal(r.faces.length,count);assert.equal(r.evaluations,0);}count=r.faces.length;
  for(const f of r.faces){
   const p=f.points.map(x=>inverse(x,b,scene.options));
   for(const x of p)assert.ok(residual(x)<tolerance,`${kind} residual ${residual(x)}`);
   const n=cross(sub(p[1],p[0]),sub(p[2],p[0])),len=Math.hypot(...n);
   // A numerically degenerate triangle has no robust recovered normal.
   if(len>1e-10){const light=Math.abs((.38*n[0]+.44*n[1]+.81*n[2])/len);assert.ok(Math.abs(f.shade-(.26+.74*light**.82))<1e-8,`lighting ${kind}`);}
   assert.ok(Math.abs(f.depth-f.points.reduce((s,x)=>s+x[2],0)/3)<1e-12);
  }
  assert.equal(r.compositing,'average-depth');
  assert.equal(r.primitives.length,r.faces.length);
  for(let i=1;i<r.primitives.length;i++)assert.ok(r.primitives[i-1].depth<=r.primitives[i].depth);
 }
});
