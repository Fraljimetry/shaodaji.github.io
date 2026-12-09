import {test} from 'node:test';
import assert from 'node:assert/strict';
import {makeCamera} from '../src/plot3d.mjs';
import {spatialConstructionPaths} from '../src/geometry3d_constructions.mjs';
const bounds={xMin:-4,xMax:8,yMin:-2,yMax:3,zMin:-8,zMax:6};
const shape={center:[1,.2,-.5],radius:1.2};
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
for(const projection of ['orthographic','perspective'])test(`${projection} tangent locus under unequal axis scaling`,()=>{
 for(const yaw of [0,35,90,180,270])for(const pitch of [-80,0,25,80]){
  const camera=makeCamera(bounds,{yaw,pitch,zoom:1,projection},800,600);
  const paths=spatialConstructionPaths('sphere',shape,bounds,camera);
  assert.equal(paths.length,1);const [path]=paths;assert.deepEqual(path[0],path.at(-1));
  for(const p of path){
   const normal=sub(p,shape.center),ray=projection==='perspective'?sub(camera.eye,p):camera.viewAxis;
   assert.ok(Math.abs(Math.hypot(...normal)-shape.radius)<1e-10);
   assert.ok(Math.abs(dot(normal,ray))<1e-9);
   const screen=camera.project(p);assert.ok(screen);const inverse=camera.screenRay(...screen);
   assert.ok(Math.abs(dot(normal,inverse.direction))<1e-9);
  }
 }
});
test('no tangent outline for an eye inside the sphere',()=>{
 const camera=makeCamera(bounds,{yaw:0,pitch:0,zoom:1,projection:'perspective'},800,600);
 assert.deepEqual(spatialConstructionPaths('sphere',{center:camera.eye,radius:2},bounds,camera),[]);
});
