import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveGeometry3D,spatialRelationCandidates} from '../src/geometry3d_model.mjs';
import {spatialConstructionPaths} from '../src/geometry3d_constructions.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
for(const type of ['cylinder','cone'])test(`${type}: exact quantities, silhouettes, persistence, dilation and recovery`,()=>{
 const objects=[[0,0,0],[0,0,4],[3,0,0]].map((xyz,i)=>({id:`p${i}`,type:'point',xyz}));
 objects.push({id:'s',type,refs:['p0','p1','p2']});
 const get=()=>resolveGeometry3D(objects).get('s'),s=get();assert.ok(s);
 near(s.volume,36*Math.PI/(type==='cone'?3:1));near(s.surfaceArea, type==='cone'?24*Math.PI:42*Math.PI);
 const camera={perspectiveMode:false,viewAxis:[1,0,0]};const paths=spatialConstructionPaths(type,s,null,camera);assert.equal(paths.length,type==='cone'?3:4);
 for(const p of paths.slice(-2)){near(p[0][0],0);near(Math.abs(p[0][1]),3);}
 assert.deepEqual(resolveGeometry3D(JSON.parse(JSON.stringify(objects))).get('s'),s);
 const candidates=spatialRelationCandidates(objects,'dilatedPoint',['s','p0'],-2);assert.equal(candidates.length,1);const scaled=resolveGeometry3D([...objects,...candidates]).get(candidates[0].id);near(scaled.volume,s.volume*8);near(scaled.surfaceArea,s.surfaceArea*4);
 objects[2].xyz=[3,0,1];assert.equal(get(),null);objects[2].xyz=[3,0,0];assert.deepEqual(get(),s);
});
