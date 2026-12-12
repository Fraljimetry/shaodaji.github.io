import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {projectedArrow} from '../src/export_fidelity.mjs';
import {newScene3D,add3DPlot,project3DScene,create3DProjectionTask} from '../src/plot3d.mjs';
// Golden output captured before Round 205 from the cumulative Round 204 source.
// Full sorted projected geometry + camera guides, not just approximate counts.
const cases=[
 ['surface3d',['sin(x)*cos(y)'],90,['6e087b5c1fc246689cd3e0397b1df5681801c67c53790279c6f14bca17302237','d4653af04694c7b6485d2c496301b9566a503e26494bd652e83226a41fd670f9','f65b8a24198d1d75e19c322aa1081fc045136a1af8701483645546e097b35cd9']],
 ['parametric3d',['cos(u)*sin(v)','sin(u)*sin(v)','cos(v)'],44,['b51235991ecaa9a13191a4645f7ec30df0d95c1d135b676b84dfbb28bf44cd38','cc5307e85e039382e6979cc1b5649dfb22621533546949b9f9da21050b45a9b4','be2c9ede78416b1ba27c531ff493449dded0fd79b35764006bd1e45401e35dad']],
 ['implicit3d',['x^2+y^2+z^2=4'],48,['c927e1a0f944bb75c79fe7897bd1247216d9fe6df9b25e18c5fe6525e5892d18','aa21757213cacbe20ed7f31b9a4531e5c7032cedbcd131f7b9c084598754010f','7369036cf006ff2999bc905652ed7b2664e0a2a619adc609b7dcdba7b0e36c07']],
 ['domain3d',['z^2+1'],64,['d5075a092a274bedd0115e3762d129e7757505313e2568f3a8f924f8376f47e7','9f25e222c7ad45bb12203ebba7adfb0527f3d9d6711e555fe21e354e6ef75aa4','a2b109bdb5b9616c68a6a50a2253bf8d37fadaf58e92b5c86466a00a8378e6dd']],
 ['vector3d',['x','y','z'],32,['2a93b3593ececd7e2e402241a570aaca916680e29458360e8493d523c3f4d316','9262f5b3a5c0f2aae608c93256ed43650d60b9351f2741d5d066c5b708846e74','e0b8397c5d20f54501d28ae2b5ca55fbc872936aa5520ffb95a774a82373694d']]
];
// Round 394: domain3d goldens match the independent direct polynomial
// oracle substituted into the Round 347 sampler, including camera projection.
// Sphere goldens now reflect oriented winding. Preserve the original exact
// projected coordinates, lighting and appearance via winding-independent
// hashes measured on the unmodified Round 347 sphere at all three angles.
const sphereCanonicalHashes=[
 '66ae177308b5f7c91880aaf44974c0590c4875ee2002ef24b9c6325fe5af587b',
 '0ba7a89c361deaa68c27be431c77800b6c4a8b84398ddca417cd3304a6b71a9c',
 '851cbf6753f545d258401106581412245609d6d86cc3aa1031c4e5b600ec87eb'
];
// RF05: retain the historical cases above as archival references. The current
// right-handed camera and subsequent renderer changes invalidate their screen-space
// hashes. RF02/RF03 independently check world geometry, lighting, phase and vectors.
// Current exact-output guards complement those mathematical checks.
const currentHashes={
 "surface3d": [
  "c9dbe05c9adaec39b9b1f442c5bfcbcbffc99ee720b1a12146448606ff4304eb",
  "d226a1e4ac4816e2fa4292efaa217b16938463477b13fbeb2252650c119e5b39",
  "8d52b140049766863511f05dc2f997ddc0aab548ace70346a645691a7d920e7d"
 ],
 "parametric3d": [
  "7dbdb2ee93c9b42a9d519faff091fb9d24d1e54a9d63f37ed7f5d27780e83604",
  "85effcba63c13ac05e9932de3144814e3b4044a0c76d4a2bc705af809e6ba057",
  "7e65969eb00453956b2b0ce58ba9c468b73fe0b31def937a8402948aad16b3f6"
 ],
 "implicit3d": [
  "7b41531579429ce79987c0987b359b11b52138dfde39bafdba9b23b3b92511d3",
  "5838ce87463aaeb4e3de81f3c2088ce79631d3ddd40b991271006f96f7f752c0",
  "ef99ced792a13dfad94e803291e0922b1ec28c773667dba9a3cac203914422d7"
 ],
 "domain3d": [
  "9e5962ba625e682d633b4c6e6b87f266280119a64c4f7cbb36016f49ef6d842c",
  "ed7c6bee7a843214f0586ea360670360c30061d0be9a1e87b6d1b627c5ec48a9",
  "5a81d2758d741588120d81961e2d4237aa66894128349b811be1b96588def37a"
 ],
 "vector3d": [
  "43d5d70b156a7cc5f91e8cce5e6c935c90d4735933090fb51b91b83711e9436b",
  "3d032e6f363304ffe12643d6c7670a3444f70e403f34bb113486e093d48695c0",
  "182e018e51db3fe6ea1ff9912d10fc6591d58fb4f229c93638cfd5239f33afef"
 ]
};
const currentSphereCanonicalHashes=["ee1816f55641ba1ae0cc870f460a787e60e2a45bcac30f49500a4be4b63f483c", "fc2ec0718fe9d838f9306f00bee0f03f6232872b26beec7517f743f88f4ded95", "c0a06b2625f61d78f7d7cf993f694f3e2ffeaa321e73c3d748be8438573f3a34"];
const canonicalFaces=result=>createHash('sha256').update(JSON.stringify(result.faces.map(({points,depth,...attrs})=>JSON.stringify({points:points.map(p=>JSON.stringify(p)).sort(),...attrs})).sort())).digest('hex');
const area=pts=>Math.abs(pts.reduce((sum,p,i)=>{const q=pts[(i+1)%pts.length];return sum+p[0]*q[1]-p[1]*q[0];},0))/2;
function contains(pts,x,y){
 let inside=false;
 for(let i=0,j=pts.length-1;i<pts.length;j=i++){
  const a=pts[i],b=pts[j];
  if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside;
 }
 return inside;
}
function verifyVectorPaint(result){
 assert.equal(result.compositing,'split-depth');
 const key=({start,end,depth,color,opacity,width})=>JSON.stringify({start,end,depth,color,opacity,width});
 const sources=new Map(result.lines.map(line=>[key(line),{line,outline:projectedArrow(line)?.outline,area:0}]));
 assert.equal(sources.size,result.lines.length);
 const inert=new Set();
 const fragments=result.primitives.flatMap(p=>{
  assert.equal(p.kind,'line');const source=sources.get(key(p.value));assert.ok(source);
  if(!source.outline){assert.equal(p.value.paintOutline,undefined);assert.ok(!inert.has(source));inert.add(source);return [];}
  const outline=p.value.paintOutline;assert.ok(outline?.length>=3);source.area+=area(outline);
  return [{source,outline}];
 });
 for(const source of sources.values()){assert.ok(Math.abs(source.area-(source.outline?area(source.outline):0))<1e-7,'Arrow silhouette area changed');assert.equal(inert.has(source),!source.outline);}
 let crossings=0;
 for(let x=201.37;x<800;x+=7.13)for(let y=101.71;y<600;y+=7.31){
  const expected=[...sources.values()].filter(s=>s.outline&&contains(s.outline,x,y));
  const actual=fragments.filter(f=>contains(f.outline,x,y)).map(f=>f.source);
  assert.equal(actual.length,expected.length,'Paint coverage differs from original silhouette');
  assert.equal(new Set(actual).size,actual.length,'Arrow fragment overlap');
  assert.ok(actual.every(s=>expected.includes(s)));
  const depth=({line:{start:a,end:b}})=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy);return (1-t)/(3.5-a[2])+t/(3.5-b[2]);};
  for(let i=1;i<actual.length;i++)assert.ok(depth(actual[i-1])<=depth(actual[i])+1e-9,'Incorrect local vector depth order');
  if(actual.length>1)crossings++;
 }
 assert.ok(crossings>0,`Must exercise overlapping arrows: ${crossings}`);
}
for(const [kind,expr,detail,hashes] of cases){
 test(`R205 exact projection/lighting/render ordering: ${kind}`,()=>{
  const scene=newScene3D(),plot=add3DPlot(scene,kind,expr);
  if(kind==='domain3d'){plot.heightMode='argument';plot.colorMode='phase';}
  if(kind==='vector3d'){plot.density=10;plot.colorRange=true;}
  scene.options.detail=detail;
  for(const [i,yaw] of [-38,25,113].entries()){
   scene.options.yaw=yaw;
   const result=project3DScene(scene,1000,700);
   assert.ok(result.faces.length+result.lines.length>0);
   // CP209: the historical golden includes the old average-depth paint stream.
   // Preserve that exact geometry/lighting fingerprint, and independently verify
   // the replacement paint stream against original arrow silhouettes and local depth.
   const primitives=kind==='vector3d'?result.lines.map(value=>({kind:'line',value,depth:value.depth})):result.primitives;
   const hash=createHash('sha256').update(JSON.stringify({faces:result.faces,lines:result.lines,primitives,cube:result.cube})).digest('hex');
   assert.equal(hash,currentHashes[kind][i],`Unexpected geometry/lighting change at yaw=${yaw}`);
   if(kind==='vector3d')verifyVectorPaint(result);
   if(kind==='implicit3d'){
    assert.equal(result.faces.length,15540);
    assert.equal(canonicalFaces(result),currentSphereCanonicalHashes[i]);
    for(let j=0;j<result.faces.length;j++){
     const f=result.faces[j];
     assert.ok(Math.abs(f.depth-f.points.reduce((sum,p)=>sum+p[2],0)/3)<=1e-15);
     assert.ok(j===0||f.depth>=result.faces[j-1].depth);
    }
   }
   if(i>0)assert.equal(result.evaluations,0,'Camera orbit should not resample');
  }
 });
}
test('R205 short-lived tasks do not publish cancelled partial projection or mutate scene',()=>{
 const scene=newScene3D();add3DPlot(scene,'surface3d',['sin(x)*cos(y)']);scene.options.detail=96;
 const original=JSON.stringify(scene);
 for(let i=0;i<12;i++){scene.options.yaw=-120+i*18;const task=create3DProjectionTask(scene,1000,700);
  task.step(0);task.cancel();assert.equal(task.result,null);assert.equal(task.step().cancelled,true);}
 const task=create3DProjectionTask(scene,1000,700);let result;
 for(let i=0;i<100000;i++){const state=task.step(1);if(state.done){result=state.result;break;}}
 assert.equal(result.faces.length,18432);assert.equal(JSON.stringify(scene),original.replace('"yaw":-38',`"yaw":${scene.options.yaw}`));
});
