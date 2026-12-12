import test from 'node:test';
import assert from 'node:assert/strict';
import {newScene3D,add3DPlot,project3DScene,scene3DBounds} from '../src/plot3d.mjs';

// Independent inverse projection: undo perspective, pitch, yaw, then normalization.
// This verifies world geometry rather than endorsing a new renderer fingerprint.
import {inverse,sub,cross} from './projection_world_oracle_helpers.mjs';

// Independent phase oracle for z^2+1, including the established HSL mapping.
function phaseRGB(x,y){
 const hue=((Math.atan2(2*x*y,x*x-y*y+1)*180/Math.PI)%360+360)%360;
 const rgb=[0,8,4].map(n=>{const k=(n+hue/30)%12;return Math.round(255*(.52-.82*.48*Math.max(-1,Math.min(k-3,9-k,1))));});
 return '#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('');
}
test('R1209 complex domain phase and color oracle',()=>{
 const scene=newScene3D(),p=add3DPlot(scene,'domain3d',['z^2+1']);p.heightMode='modulus';p.colorMode='phase';scene.options.detail=48;
 const b=scene3DBounds(scene);let count;
 for(const projection of ['orthographic','perspective'])for(const yaw of [-38,25,113]){
  Object.assign(scene.options,{projection,yaw});const r=project3DScene(scene,1000,700);assert.ok(r.faces.length);assert.equal(r.limited,false);
  if(count!==undefined){assert.equal(r.faces.length,count);assert.equal(r.evaluations,0);}count=r.faces.length;
  let exact=0;
  for(const f of r.faces){const q=f.points.map(x=>inverse(x,b,scene.options));
   if(q.every(([x,y,z])=>z>1e-8&&Math.abs(z-Math.hypot(x*x-y*y+1,2*x*y))<1e-8)){
    assert.ok(q.some(([x,y])=>phaseRGB(x,y)===f.color),`Unexpected phase color ${f.color} vs ${JSON.stringify(q.map(([x,y])=>phaseRGB(x,y)))} at ${JSON.stringify(q)}`);exact++;
   }
   assert.equal(f.domainColoring,true);
  }
  assert.ok(exact>100);
 }
});
test('R1209 radial vector field independent direction and length oracle',()=>{
 const scene=newScene3D(),p=add3DPlot(scene,'vector3d',['x','y','z']);p.density=10;p.normalized=true;
 const b=scene3DBounds(scene);let count;
 const length=Math.min(...['x','y','z'].map(a=>(p.bounds[a+'Max']-p.bounds[a+'Min'])/p.density))*.35;
 for(const projection of ['orthographic','perspective'])for(const yaw of [-38,25,113]){
  Object.assign(scene.options,{projection,yaw});const r=project3DScene(scene,1000,700);assert.ok(r.lines.length);assert.equal(r.limited,false);
  if(count!==undefined){assert.equal(r.lines.length,count);assert.equal(r.evaluations,0);}count=r.lines.length;
  for(const line of r.lines){const a=inverse(line.start,b,scene.options),c=inverse(line.end,b,scene.options),mid=a.map((x,i)=>(x+c[i])/2),v=sub(c,a);
   assert.ok(Math.abs(Math.hypot(...v)-length)<1e-9);
   assert.ok(Math.hypot(...cross(mid,v))<1e-9);assert.ok(mid.reduce((s,x,i)=>s+x*v[i],0)>0);
   assert.ok(Math.abs(line.depth-(line.start[2]+line.end[2])/2)<1e-12);
  }
 }
});
