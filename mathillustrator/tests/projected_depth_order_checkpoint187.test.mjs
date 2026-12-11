import test from 'node:test';
import assert from 'node:assert/strict';
import {orderProjectedFaces} from '../src/projected_depth_order.mjs';
import {projectedFaceHit} from '../src/geometry3d_depth.mjs';
const face=(id,z)=>({id,opacity:.5,points:[[0,0,z[0]],[100,0,z[1]],[0,100,z[2]]]});
for(const perspective of [false,true])test(`crossing faces order locally (${perspective?'perspective':'orthographic'})`,()=>{
 const faces=[face('a',[-1,1,-1]),face('b',[0,0,0])];
 for(const input of [faces,[...faces].reverse()]){
  const fragments=orderProjectedFaces(input,{perspective});
  assert.equal(fragments.length,3);
  for(const [x,y] of [[10,10],[80,5]]){
   const hits=fragments.map(f=>({id:f.id,p:projectedFaceHit(f.points,x,y,perspective)})).filter(f=>f.p);
   assert.equal(hits.length,2);assert.ok(hits[0].p[2]<hits[1].p[2]);
   const expected=faces.map(f=>({id:f.id,p:projectedFaceHit(f.points,x,y,perspective)})).sort((a,b)=>a.p[2]-b.p[2]);
   assert.deepEqual(hits.map(h=>h.id),expected.map(h=>h.id));
  }
 }
});
test('resource exhaustion is explicit and input remains unchanged',()=>{
 const faces=[face('a',[-1,1,-1]),face('b',[0,0,0])],before=JSON.stringify(faces);
 assert.equal(orderProjectedFaces(faces,{maxFragments:2}),null);
 assert.equal(orderProjectedFaces(faces,{maxDepth:1}),null);
 assert.equal(JSON.stringify(faces),before);
});
test('coplanar input order and original appearance survive',()=>{
 const faces=[face('a',[1,1,1]),face('b',[1,1,1])];
 assert.deepEqual(orderProjectedFaces(faces),faces);
});
test('three mutually crossing planes agree with independent depth oracle at sampled interiors',()=>{
 const faces=[face('a',[-1,1,-1]),face('b',[0,0,0]),face('c',[1,-1,-1])];
 for(const perspective of [false,true]){
  const fragments=orderProjectedFaces(faces,{perspective});assert.ok(fragments);
  let checked=0;
  for(let x=3;x<96;x+=3)for(let y=2;y<98-x;y+=3){
   const expected=faces.map(f=>({id:f.id,p:projectedFaceHit(f.points,x,y,perspective)})).sort((a,b)=>a.p[2]-b.p[2]);
   if(expected.some((f,i)=>i&&Math.abs(f.p[2]-expected[i-1].p[2])<1e-7))continue;
   const actual=fragments.filter(f=>projectedFaceHit(f.points,x,y,perspective));
   assert.deepEqual(actual.map(f=>f.id),expected.map(f=>f.id));checked++;
  }
  assert.ok(checked>400);
 }
});
test('BSP cuts never acquire artificial mesh edges; original perimeter is conserved',()=>{
 for(const perspective of [false,true]){
  const input=[face('a',[-1,1,-1]),face('b',[0,0,0])];
  const fragments=orderProjectedFaces(input,{perspective});
  for(const source of input){
   const parts=fragments.filter(f=>f.id===source.id);
   const edges=parts.flatMap(f=>f.meshEdges??f.points.map((p,i)=>[p,f.points[(i+1)%f.points.length]]));
   const length=edges.reduce((s,[a,b])=>s+Math.hypot(a[0]-b[0],a[1]-b[1]),0);
   assert.ok(Math.abs(length-(200+Math.sqrt(20000)))<1e-7);
   for(const [a,b] of edges)assert.ok([p=>Math.abs(p[0])<1e-7,p=>Math.abs(p[1])<1e-7,p=>Math.abs(p[0]+p[1]-100)<1e-7].some(fn=>fn(a)&&fn(b)));
  }
 }
});
test('a crossing arrow silhouette is partitioned without new arrowheads',()=>{
 for(const perspective of [false,true]){
  const surface=face('surface',[0,0,0]);
  const stroke={id:'arrow',start:[10,20,-1],end:[70,20,1],depth:0,opacity:.4,outline:[[10,19],[60,19],[60,16],[70,20],[60,24],[60,21],[10,21]]};
  const result=orderProjectedFaces([surface],{perspective,strokes:[stroke]});
  assert.deepEqual(result.map(p=>p.id),['arrow','surface','arrow']);
  const area=pts=>Math.abs(pts.reduce((s,p,i)=>{const q=pts[(i+1)%pts.length];return s+p[0]*q[1]-p[1]*q[0];},0))/2;
  assert.ok(Math.abs(area(result[0].paintOutline)+area(result[2].paintOutline)-area(stroke.outline))<1e-8);
  assert.equal(result[0].opacity,.4);assert.equal(result[2].opacity,.4);
  assert.equal(orderProjectedFaces([surface],{perspective,strokes:[stroke],maxFragments:2}),null);
 }
});
test('crossing stroke depth planes agree with independent point oracle',()=>{
 const a={id:'a',start:[0,50,-1],end:[100,50,1],depth:0,outline:[[0,40],[100,40],[100,60],[0,60]]};
 const b={id:'b',start:[50,0,0],end:[50,100,0],depth:0,outline:[[20,0],[80,0],[80,100],[20,100]]};
 for(const perspective of [false,true])for(const strokes of [[a,b],[b,a]]){
  const ordered=orderProjectedFaces([],{perspective,strokes});assert.ok(ordered);
  for(const x of [30,70]){
   const hits=ordered.filter(s=>projectedFaceHit(s.paintOutline.map(p=>[...p,0]),x,50,false));
   const depth=perspective?3.5-1/((1-x/100)/4.5+(x/100)/2.5):-1+2*x/100;
   assert.deepEqual(hits.map(s=>s.id),depth<0?['a','b']:['b','a']);
  }
 }
});
