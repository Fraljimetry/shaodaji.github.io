import {test} from 'node:test';
import assert from 'node:assert/strict';
import {makeCamera} from '../src/plot3d.mjs';
import {spatialConstructionPaths} from '../src/geometry3d_constructions.mjs';
const bounds={xMin:-1,xMax:1,yMin:-1,yMax:1,zMin:-1,zMax:1};
const shape={center:[0,0,0],radius:1,normal:[0,0,1]};
const camera=(zoom,projection='orthographic')=>makeCamera(bounds,{yaw:25,pitch:89,zoom,projection},1600,1200);
test('projected circle refines with zoom without changing incidence or closure',()=>{
 const [small]=spatialConstructionPaths('circle',shape,bounds,camera(.1));
 const [large]=spatialConstructionPaths('circle',shape,bounds,camera(8));
 assert.equal(small.length,65);assert.ok(large.length>small.length&&large.length<=513);
 assert.deepEqual(large[0],large.at(-1));
 for(const p of large){assert.ok(Math.abs(Math.hypot(...p)-1)<1e-12);assert.equal(p[2],0);}
 const cam=camera(8);
 for(let i=1;i<large.length;i++){
  const a=large[i-1],b=large[i],m=a.map((v,j)=>v+b[j]),r=Math.hypot(...m);
  const [u,v,w]=[a,b,m.map(x=>x/r)].map(cam.project);
  const dx=v[0]-u[0],dy=v[1]-u[1],d=dx*dx+dy*dy;
  const t=Math.max(0,Math.min(1,((w[0]-u[0])*dx+(w[1]-u[1])*dy)/d));
  assert.ok(Math.hypot(w[0]-u[0]-t*dx,w[1]-u[1]-t*dy)<=.35);
 }
});
test('perspective near-plane refinement stays bounded and finite',()=>{
 const cam=makeCamera(bounds,{yaw:90,pitch:0,zoom:8,projection:'perspective'},1600,1200);
 const [path]=spatialConstructionPaths('circle',{...shape,center:[-3,0,0]},bounds,cam);
 assert.ok(path.length<=513);assert.deepEqual(path[0],path.at(-1));
 assert.ok(path.every(p=>p.every(Number.isFinite)));
 assert.ok(path.some(p=>cam.project(p))&&path.some(p=>!cam.project(p)));
});
