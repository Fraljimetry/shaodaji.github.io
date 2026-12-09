import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialSolid} from '../src/geometry3d_solids.mjs';
const A=[0,0,0],B=[2,0,0],C=[0,3,0],D=[0,0,4];
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8*Math.max(1,Math.abs(y)),`${x} != ${y}`);
const cases=[['tetrahedron',[A,B,C,D],4,6,4,4],['cuboid',[A,B,C,D],8,12,6,24],['prism',[A,B,C,D],6,9,5,12],['pyramid',[A,B,[2,3,0],C,D],5,8,5,8]];
for(const [type,points,n,edges,faces,volume] of cases)test(type+' topology, scaling, translation and volume',()=>{
 const s=spatialSolid(type,points);assert.ok(s);assert.equal(s.vertices.length,n);assert.equal(s.edges.length,edges);assert.equal(s.faces.length,faces);near(s.volume,volume);assert.equal(n-edges+faces,2);
 const t=spatialSolid(type,points.map(p=>p.map(v=>3*v+1000)));near(t.volume,27*volume);near(t.surfaceArea,9*s.surfaceArea);
});
test('known surface areas',()=>{near(spatialSolid('cuboid',[A,B,C,D]).surfaceArea,52);near(spatialSolid('prism',[A,B,C,D]).surfaceArea,6+4*(5+Math.sqrt(13)));});
test('invalid solids',()=>{for(const type of ['tetrahedron','cuboid','prism'])assert.equal(spatialSolid(type,[A,B,C,[1,1,0]]),null);assert.equal(spatialSolid('cuboid',[A,B,C,[1,0,4]]),null);assert.equal(spatialSolid('pyramid',[A,B,C,[2,3,0],D]),null);});
