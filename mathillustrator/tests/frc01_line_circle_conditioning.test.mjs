import test from 'node:test';
import assert from 'node:assert/strict';
import {intersectLineCircle} from '../src/model.mjs';

const near=(p,q,r)=>{
 assert.ok(p,`missing root ${q}`);
 assert.ok(Math.hypot(p[0]-q[0],p[1]-q[1])<=r*1e-12,`${p} != ${q}`);
};

test('distant line origins preserve microscopic secant roots and direction ordering',()=>{
 for(const distance of [1e4,1e6,1e8])for(const r of [1e-12,1e-9,1e-6])for(const sign of [-1,1]){
  const circle={center:[0,0],radius:r};
  for(const offset of [0,r/2]){
   const line={a:[distance,offset],d:[sign,0],domain:'infinite'};
   const roots=intersectLineCircle(line,circle),h=Math.sqrt(r*r-offset*offset);
   assert.equal(roots.tangent,false);
   near(roots.minus,[-sign*h,offset],r);
   near(roots.plus,[sign*h,offset],r);
  }
 }
});

test('distant origins preserve vertical tangencies and finite-domain clipping',()=>{
 const r=1e-9,circle={center:[0,0],radius:r},a=[r,1e8];
 const tangent=intersectLineCircle({a,d:[0,-1],domain:'ray'},circle);
 assert.equal(tangent.tangent,true); near(tangent.minus,[r,0],r);near(tangent.plus,[r,0],r);
 const ray={a:[1e8,0],d:[1,0],domain:'ray'};
 assert.equal(intersectLineCircle(ray,circle).minus,null);
 assert.equal(intersectLineCircle({...ray,d:[-1,0],domain:'segment',length:1e7},circle).plus,null);
 const segment=intersectLineCircle({...ray,d:[-1,0],domain:'segment',length:2e8},circle);
 near(segment.minus,[r,0],r);near(segment.plus,[-r,0],r);
});

import {newDoc,addPoint,append,createResolver,validateDoc} from '../src/model.mjs';
import {generalCrossings} from '../src/geometry_round50.mjs';
test('unified Intersection points and persisted branch objects use the same conditioned roots',()=>{
 const doc=newDoc(),r=1e-9;
 const p=(x,y)=>addPoint(doc,[x,y]).id;
 const line=append(doc,{type:'line',refs:[p(1e6,0),p(1e6-1,0)]});
 const circle=append(doc,{type:'circle',refs:[p(0,0),p(r,0)]});
 const roots=generalCrossings(line,circle,createResolver(doc));
 assert.equal(roots.length,2);near(roots[0],[r,0],r);near(roots[1],[-r,0],r);
 for(let i=0;i<2;i++)append(doc,{type:'generalIntersection',refs:[line.id,circle.id],rootIndex:i});
 validateDoc(doc);
 const resolver=createResolver(doc);
 for(const [i,o] of doc.objects.filter(o=>o.type==='generalIntersection').entries())near(resolver.at(o.id),roots[i],r);
});

 test('conditioned roots canonicalize exact zero without rounding microscopic coordinates',()=>{
 const circle={center:[0,0],radius:1e-12};
 for(const sign of [-1,1]){
  const roots=intersectLineCircle({a:[1e8,0],d:[sign,-0],domain:'infinite'},circle);
  assert.deepEqual(roots.minus,[-sign*circle.radius,0]);
  assert.deepEqual(roots.plus,[sign*circle.radius,0]);
 }
});
