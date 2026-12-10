import {test} from 'node:test';
import assert from 'node:assert/strict';
import {resolveSpatialConstruction as resolve,spatialCircumsphere} from '../src/geometry3d_constructions.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(b)),`${a} != ${b}`);
const points=[[1,2,3],[3,2,3],[1,4,3]];
test('triangle and plane',()=>{near(resolve('triangle',points).area,2);assert.deepEqual(resolve('plane',points).normal,[0,0,1]);});
test('circle in arbitrary orientation',()=>{for(let i=1;i<100;i++){const a=[i,-i,3],b=[i+2,-i+2,3],c=[i,-i,7];const r=resolve('circle',[a,b,c]);for(const p of [a,b,c])near(Math.hypot(...p.map((v,k)=>v-r.center[k])),r.radius);near(Math.hypot(...r.normal),1);}});
test('sphere radius and collapse',()=>{near(resolve('sphere',[[0,0,0],[1,2,2]]).radius,3);assert.equal(resolve('sphere',[points[0],points[0]]),null);});
test('degenerate triples recover',()=>{for(const type of ['triangle','plane','circle']){assert.equal(resolve(type,[[0,0,0],[1,1,1],[2,2,2]]),null);assert.ok(resolve(type,points));}});
test('concave planar polygon with collinear initial vertices',()=>{const p=[[0,0,1],[1,0,1],[2,0,1],[2,2,1],[1,1,1],[0,2,1]];near(resolve('polygon',p).area,3);near(resolve('polygon',[...p].reverse()).area,3);});
test('invalid polygons',()=>{for(const p of [[[0,0,0],[2,2,0],[0,2,0],[2,0,0]],[[0,0,0],[2,0,0],[2,2,1],[0,2,0]],[[0,0,0],[2,0,0],[0,2,0],[2,0,0]]])assert.equal(resolve('polygon',p),null);});
test('invalid input',()=>{assert.equal(resolve('circle',[[0,0,0],[1,0,0],[NaN,1,0]]),null);assert.equal(resolve('sphere',points),null);assert.equal(resolve('unknown',points),null);});

test('subnormal spatial frames normalize without reciprocal overflow',()=>{
 const s=1e-310,a=[0,0,0],b=[s,0,0],c=[0,s,0],d=[0,0,s];
 for(const type of ['plane','triangle','circle']){const result=resolve(type,[a,b,c]);assert.ok(result,type);assert.deepEqual(result.normal,[0,0,1]);}
 const circle=resolve('circle',[a,b,c]);assert.ok(Math.abs(circle.radius/s-Math.SQRT1_2)<1e-12);
 const polygon=resolve('polygon',[a,b,[s,s,0],c]);assert.ok(polygon);assert.ok(polygon.normal.every((v,i)=>v===[0,0,1][i]));
 const sphere=spatialCircumsphere([a,b,c,d]);assert.ok(sphere);assert.ok(Math.abs(sphere.radius/s-Math.sqrt(3)/2)<1e-12);
 assert.equal(resolve('plane',[a,b,[2*s,0,0]]),null);
});
