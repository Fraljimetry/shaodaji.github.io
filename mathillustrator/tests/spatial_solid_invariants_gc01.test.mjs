import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialSolid,spatialPolyhedralSection,spatialCurvedSection} from '../src/geometry3d_solids.mjs';
import {REGULAR_SOLID_KINDS} from '../src/geometry3d_polytope.mjs';
const A=[0,0,0], B=[2,0,0], C=[0,3,0], D=[0,0,4];
const near=(a,b)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=1e-8*Math.max(Math.abs(b),1e-30),`${a} != ${b}`);
const cases=[['tetrahedron',[A,B,C,D]],['cuboid',[A,B,C,D]],['prism',[A,B,C,D]],['pyramid',[A,B,[2,3,0],C,D]],['cylinder',[A,D,B]],['cone',[A,D,B]],['polytope',[A,B,C,D,[2,3,4]]],...REGULAR_SOLID_KINDS.map(k=>['regularSolid',[A,B,C],k])];
for(const [type,points,kind] of cases)test(`${type} ${kind??''} rigid-motion and scale invariants`,()=>{
 const base=spatialSolid(type,points,kind);assert.ok(base);
 for(const s of [.001,1,1000])for(const sign of [-1,1]){
  const f=([x,y,z])=>[s*(sign*x/3-2*y/3+2*z/3+7),s*(2*sign*x/3+2*y/3+z/3-5),s*(-2*sign*x/3+y/3+2*z/3+2)];
  const h=spatialSolid(type,points.map(f),kind);assert.ok(h);
  near(h.surfaceArea,base.surfaceArea*s*s);near(h.volume,base.volume*s*s*s);
  assert.equal(h.vertices.length,base.vertices.length);assert.equal(h.faces.length,base.faces.length);
 }
});
test('section normal reversal and off-solid recovery preserve exact areas',()=>{
 for(const [type,points,expected] of [['cuboid',[A,B,C,D],6],['cylinder',[A,D,B],4*Math.PI],['cone',[A,D,B],Math.PI]]){
  const h=spatialSolid(type,points);const section=p=>type==='cuboid'?spatialPolyhedralSection(h,p):spatialCurvedSection(type,h,p);
  for(const n of [1,-1]){const result=section({origin:[0,0,2],normal:[0,0,n]});assert.ok(result,type);near(result.area,expected);}
  assert.equal(section({origin:[0,0,5],normal:[0,0,1]}),null);
  near(section({origin:[0,0,2],normal:[0,0,1]}).area,expected);
 }
});
