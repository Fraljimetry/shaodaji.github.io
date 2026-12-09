import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveGeometry3D,spatialRelationCandidates} from '../src/geometry3d_model.mjs';
import {spatialSolid,spatialPolyhedralSection} from '../src/geometry3d_solids.mjs';
import {spatialTransformPoint} from '../src/geometry3d_transforms.mjs';
const points=[[0,0,0],[2,0,0],[0,3,0],[0,0,4]];
const solid=spatialSolid('cuboid',points);
test('exact section, face coincidence, disjoint and edge tangency',()=>{
 for(const z of [0,2,4]){const section=spatialPolyhedralSection(solid,{origin:[0,0,z],normal:[0,0,1]});assert.equal(section.vertices.length,4);assert.ok(Math.abs(section.area-6)<1e-9);}
 assert.equal(spatialPolyhedralSection(solid,{origin:[0,0,5],normal:[0,0,1]}),null);
 assert.equal(spatialPolyhedralSection(solid,{origin:[0,0,0],normal:[1,1,0]}),null);
});
test('half turn and central symmetry involutions',()=>{
 for(const [type,parent] of [['axialReflection',{a:[1,0,0],d:[0,0,1]}],['pointReflection',{xyz:[1,0,0]}]]){const p=[2,3,4],q=spatialTransformPoint(type,p,parent).xyz,r=spatialTransformPoint(type,q,parent).xyz;assert.ok(r.every((x,i)=>Math.abs(x-p[i])<1e-12));}
});
test('polyhedral section persistence and recovery, whole-solid reflections',()=>{
 const objects=[...points,[0,0,2],[2,0,2],[0,3,2]].map((xyz,i)=>({id:'p'+i,type:'point',xyz:[...xyz]}));
 objects.push({id:'s',type:'cuboid',refs:['p0','p1','p2','p3']},{id:'plane',type:'plane',refs:['p4','p5','p6']},{id:'axis',type:'line',refs:['p0','p3']});
 const [section]=spatialRelationCandidates(objects,'crossSection',['s','plane']);assert.ok(section);objects.push(section);
 assert.ok(Math.abs(resolveGeometry3D(JSON.parse(JSON.stringify(objects))).get(section.id).area-6)<1e-9);
 for(const [type,ref] of [['axialReflection','axis'],['pointReflection','p0']]){const [o]=spatialRelationCandidates(objects,type,['s',ref]);assert.ok(o);assert.ok(Math.abs(resolveGeometry3D([...objects,o]).get(o.id).volume-24)<1e-9);}
 for(let i=4;i<7;i++)objects[i].xyz[2]=5;assert.equal(resolveGeometry3D(objects).get(section.id),null);
 for(let i=4;i<7;i++)objects[i].xyz[2]=2;assert.ok(resolveGeometry3D(objects).get(section.id));
});
