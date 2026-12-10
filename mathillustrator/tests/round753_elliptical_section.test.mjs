import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialSolid,spatialCurvedSection} from '../src/geometry3d_solids.mjs';
test('unclipped oblique cylinder ellipses retain area accuracy across aspect ratios and scales',()=>{
 for(const k of [1e-5,1,1e5])for(const h of [4,40,400,4000])for(const sign of [-1,1]){
  const s=spatialSolid('cylinder',[[0,0,0],[0,0,h*k],[k,0,0]]),m=h/4;
  const c=spatialCurvedSection('cylinder',s,{origin:[0,0,h*k/2],normal:[sign*m,0,sign]});
  assert.equal(c.sectionKind,'curved');assert.equal(c.approximateMeasurements,true);assert.equal(c.vertices.length,256);
  const exact=Math.PI*k*k*Math.hypot(1,m);
  assert.ok(Math.abs(c.area/exact-1)<.00011,`height=${h}, scale=${k}, ratio=${c.area/exact}`);
  for(const [x,y,z] of c.vertices){assert.ok(Math.abs(Math.hypot(x,y)/k-1)<1e-10);assert.ok(Math.abs((z-h*k/2+m*x)/(h*k))<1e-12);}
 }
});
