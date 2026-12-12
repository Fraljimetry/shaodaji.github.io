import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCamera,DEFAULT_3D_OPTIONS} from '../src/plot3d.mjs';
const bounds={xMin:-1,xMax:1,yMin:-1,yMax:1,zMin:-1,zMax:1};
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
for(const projection of ['orthographic','perspective'])test(`right-handed screen basis and inverse picking: ${projection}`,()=>{
 for(const yaw of [-180,-90,-38,0,38,90,179])for(const pitch of [-89,-26,0,26,89]){
  const c=makeCamera(bounds,{...DEFAULT_3D_OPTIONS,yaw,pitch,projection},800,600);
  const o=c.turn([0,0,0]);
  const [ex,ey,ez]=[[1,0,0],[0,1,0],[0,0,1]].map(p=>sub(c.turn(p),o));
  // Screen y points down; depth points toward the observer. In (right,up,toward)
  // coordinates a right-handed world basis has a positive triple product.
  const physical=p=>[p[0],-p[1],p[2]];
  assert.ok(Math.abs(dot(cross(physical(ex),physical(ey)),physical(ez))-1)<1e-12);
  const p=[.25,-.5,.7],pixel=c.project(p),ray=c.screenRay(...pixel.slice(0,2));
  const delta=sub(p,ray.origin);assert.ok(Math.hypot(...cross(delta,ray.direction))<1e-10);
  assert.ok(dot(delta,ray.direction)>0);
  const centerRay=c.screenRay(400,300);
  assert.ok(dot(c.viewAxis,centerRay.direction)<0);
 }
});
test('default view places positive x down-left, y down-right, z up',()=>{
 const c=makeCamera(bounds,DEFAULT_3D_OPTIONS,800,600),o=c.project([0,0,0]);
 const [x,y,z]=[[1,0,0],[0,1,0],[0,0,1]].map(p=>sub(c.project(p),o));
 assert.ok(x[0]<0&&x[1]>0);assert.ok(y[0]>0&&y[1]>0);assert.ok(Math.abs(z[0])<1e-12&&z[1]<0);
});
