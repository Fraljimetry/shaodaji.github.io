import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialSolid,spatialCurvedSection} from '../src/geometry3d_solids.mjs';
const solid=(type,k)=>spatialSolid(type,[[0,0,0],[0,0,4*k],[3*k,0,0]]);
const cut=(type,k,o,n)=>spatialCurvedSection(type,solid(type,k),{origin:o,normal:n});
test('tiny nonzero tilt at a cap clips half the disk, not a full exact circle',()=>{
 for(const type of ['cylinder','cone'])for(const k of [1e-5,1,1e5])for(const sign of [-1,1]){
  const n=[1e-11*sign,0,1],c=cut(type,k,[0,0,0],n);
  assert.equal(c.sectionKind,'curved');assert.equal(c.approximateMeasurements,true);
  assert.ok(Math.abs(c.area/(k*k)-4.5*Math.PI)<.02);
  for(const [x,y,z] of c.vertices)assert.ok(Math.abs(z+n[0]*x)<1e-14*k);
  assert.equal(cut(type,k,[0,0,0],[0,0,1]).sectionKind,'circle');
 }
});
test('noncentral axial cone section must not include the apex or claim exact triangular measurements',()=>{
 for(const k of [1e-5,1,1e5])for(const sign of [-1,1]){
  const x=sign*1e-10*k,c=cut('cone',k,[x,0,0],[1,0,0]);
  assert.equal(c.sectionKind,'curved');assert.equal(c.approximateMeasurements,true);
  for(const p of c.vertices)assert.ok(Math.abs(p[0]-x)<1e-15*k);
  assert.equal(cut('cone',k,[0,0,0],[1,0,0]).sectionKind,'triangle');
 }
});
