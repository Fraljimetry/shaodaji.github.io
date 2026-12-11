import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCamera} from '../src/plot3d.mjs';
const bounds={xMin:-13,xMax:7,yMin:2,yMax:8,zMin:-4,zMax:26};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
for(const projection of ['perspective','orthographic'])test(`camera ray agrees with independent world-space geometry: ${projection}`,()=>{
 let count=0;
 for(const yaw of [-180,-90,-33,0,42,90,179])for(const pitch of [-89,-45,0,28,89])for(const zoom of [.25,1,3]){
  const camera=makeCamera(bounds,{yaw,pitch,zoom,projection},923,571);
  for(const p of [[-13,2,-4],[7,8,26],[-3,5,11],[-5,3,17],[2,7,0]]){
   const pixel=camera.project(p);assert.ok(pixel);
   const ray=camera.screenRay(...pixel.slice(0,2));assert.ok(ray);
   const delta=sub(p,ray.origin),t=dot(delta,ray.direction);
   assert.ok(t>=0);assert.ok(Math.abs(Math.hypot(...ray.direction)-1)<1e-12);
   const error=Math.hypot(...delta.map((v,i)=>v-t*ray.direction[i]));assert.ok(error<1e-10,`${yaw}/${pitch}/${zoom}: ${error}`);
   count++;
  }
 }
 assert.equal(count,525);
});
test('perspective segment clipping agrees with analytic plane intersection and reversed endpoint order',()=>{
 const b={xMin:-1,xMax:1,yMin:-1,yMax:1,zMin:-1,zMax:1};
 const c=makeCamera(b,{yaw:0,pitch:0,zoom:1,projection:'perspective'},800,600);
 for(const a of [[-1,-2,2],[0,0,0],[2,2,-1]])for(const d of [[3,4,1],[-2,7,-3],[0,100,5]]){
  const t=(3-a[1])/(d[1]-a[1]);const hit=a.map((x,i)=>x+t*(d[i]-x));hit[1]=3;
  const actual=c.projectPrimitive([a,d]),reversed=c.projectPrimitive([d,a]);
  assert.equal(actual.length,2);assert.equal(reversed.length,2);
  for(let j=0;j<3;j++){assert.ok(Math.abs(actual[1][j]-c.project(hit)[j])<1e-9);assert.ok(Math.abs(actual[1][j]-reversed[0][j])<1e-9);}
 }
});
