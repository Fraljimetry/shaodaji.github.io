import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveGeometry3D,spatialRelationCandidates} from '../src/geometry3d_model.mjs';
import {spatialConstructionPaths} from '../src/geometry3d_constructions.mjs';
const points=[[0,0,0],[2,0,0],[0,2,0],[0,0,2],[2,2,0]].map((xyz,i)=>({id:'p'+i,type:'point',xyz}));
const seed=()=>[...structuredClone(points),{id:'plane',type:'plane',refs:['p0','p1','p2']},{id:'line',type:'line',refs:['p0','p3']},{id:'circle',type:'circle',refs:['p0','p1','p2']},{id:'circle2',type:'circle',refs:['p0','p1','p3']}];
const near=(a,b)=>assert.ok(a.every((v,i)=>Math.abs(v-b[i])<1e-9),`${a} != ${b}`);
const add=(items,type,refs,k)=>{const result=spatialRelationCandidates(items,type,refs,k);assert.ok(result.length,type);items.push(...result);return result[0].id;};
test('all seven constructions persist and resolve with dependent references',()=>{
 const items=seed(),a=add(items,'angleBisector',['p1','p0','p2']),s=add(items,'circumsphere',['p0','p1','p2','p3']),p=add(items,'parallelPlane',['p3','plane']),q=add(items,'perpendicularPlane',['p1',a]),t=add(items,'tangentPlane',['p0',s]),b=add(items,'bisectorPlane',['p0','p3']);
 const intersections=spatialRelationCandidates(items,'circleCircleIntersection',['circle','circle2']);assert.equal(intersections.length,2);items.push(...intersections);
 const r=resolveGeometry3D(JSON.parse(JSON.stringify(items)));near(r.get(a).d,[Math.SQRT1_2,Math.SQRT1_2,0]);near(r.get(s).center,[1,1,1]);near(r.get(p).origin,[0,0,2]);near(r.get(q).normal,r.get(a).d);near(r.get(t).normal,[-1/Math.sqrt(3),-1/Math.sqrt(3),-1/Math.sqrt(3)]);near(r.get(b).origin,[0,0,1]);
 assert.ok(intersections.every(o=>r.get(o.id).xyz.slice(1).every(v=>Math.abs(v)<1e-9)));
 items[3].xyz=[2,2,0];assert.equal(resolveGeometry3D(items).get(s),null);assert.equal(resolveGeometry3D(items).get(t),null);items[3].xyz=[0,0,2];assert.ok(resolveGeometry3D(items).get(t));
});
test('derived planes and spheres support constraints, outlines and transformations',()=>{
 const items=seed(),s=add(items,'circumsphere',['p0','p1','p2','p3']),p=add(items,'parallelPlane',['p3','plane']);
 items.push({id:'on',type:'pointOnObject',refs:[p],parameters:[1,2]},{id:'surface',type:'pointOnObject',refs:[s],parameters:[1,0,0]});
 const copy=add(items,'dilatedPoint',[s,'p0'],2),planeCopy=add(items,'dilatedPoint',[p,'p0'],2);const r=resolveGeometry3D(items);
 assert.equal(r.get('on').xyz[2],2);near(r.get('surface').xyz,[1+Math.sqrt(3),1,1]);near(r.get(copy).center,[2,2,2]);near(r.get(planeCopy).origin,[0,0,4]);
 assert.ok(spatialConstructionPaths('circumsphere',r.get(s)).length);assert.ok(spatialConstructionPaths('parallelPlane',r.get(p),{xMin:-5,xMax:5,yMin:-5,yMax:5,zMin:-5,zMax:5}).length);
});
