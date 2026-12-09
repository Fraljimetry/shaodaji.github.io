import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCamera,defaultBounds3D,DEFAULT_3D_OPTIONS} from '../src/plot3d.mjs';
import {constructionPlane,pointOnConstructionPlane} from '../src/geometry3d_plane.mjs';
const camera=(projection,yaw=-38,pitch=26,bounds=defaultBounds3D(),zoom=1)=>makeCamera(bounds,{...DEFAULT_3D_OPTIONS,projection,yaw,pitch,zoom},820,460);
const close=(a,b)=>{assert.ok(a);a.forEach((v,i)=>assert.ok(Math.abs(v-b[i])<1e-8,`${a} != ${b}`));};
test('all coordinate planes and offsets',()=>{
 assert.deepEqual(constructionPlane('XZ',2),{origin:[0,2,0],normal:[0,1,0]});
 assert.deepEqual(constructionPlane('YZ',-2),{origin:[-2,0,0],normal:[1,0,0]});
 assert.deepEqual(constructionPlane(),{origin:[0,0,0],normal:[0,0,1]});
 for(const args of [['bad',0],['XY',Infinity],['XZ',1e9],['toString',0]])assert.throws(()=>constructionPlane(...args));
});
for(const projection of ['perspective','orthographic'])test(`${projection} roundtrip across camera poses and anisotropic bounds`,()=>{
 const bounds={xMin:-2,xMax:8,yMin:-8,yMax:4,zMin:-5,zMax:5};
 for(const yaw of [-70,-38,35,70])for(const pitch of [-45,26,60])for(const zoom of [.5,1,2]){
  const c=camera(projection,yaw,pitch,bounds,zoom);
  for(const [name,axis] of [['XY',2],['XZ',1],['YZ',0]]){
   const p=[2,-1,.5],s=c.project(p);close(pointOnConstructionPlane(c,s[0],s[1],constructionPlane(name,p[axis])),p);
  }
 }
});
test('edge-on, invalid and perspective clipped intersections',()=>{
 const c=camera('orthographic',0,0);assert.equal(pointOnConstructionPlane(c,410,230,constructionPlane('XY')),null);
 assert.equal(pointOnConstructionPlane(c,NaN,230,constructionPlane('XZ')),null);
 assert.equal(pointOnConstructionPlane(c,410,230,{origin:[0,0,0],normal:[0,0,0]}),null);
 const p=camera('perspective',0,0);assert.equal(pointOnConstructionPlane(p,410,230,constructionPlane('XZ',13)),null);
 close(pointOnConstructionPlane(p,410,230,constructionPlane('XZ',0)),[0,0,0]);
});
test('arbitrary supporting plane',()=>{
 const c=camera('perspective'),p=[1,2,3],s=c.project(p);close(pointOnConstructionPlane(c,s[0],s[1],{origin:p,normal:[1,2,3]}),p);
});
