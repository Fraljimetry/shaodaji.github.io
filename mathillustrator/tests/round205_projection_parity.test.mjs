import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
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
const canonicalFaces=result=>createHash('sha256').update(JSON.stringify(result.faces.map(({points,depth,...attrs})=>JSON.stringify({points:points.map(p=>JSON.stringify(p)).sort(),...attrs})).sort())).digest('hex');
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
   const hash=createHash('sha256').update(JSON.stringify({faces:result.faces,lines:result.lines,primitives:result.primitives,cube:result.cube})).digest('hex');
   assert.equal(hash,hashes[i],`Unexpected geometry/lighting change at yaw=${yaw}`);
   if(kind==='implicit3d'){
    assert.equal(result.faces.length,15540);
    assert.equal(canonicalFaces(result),sphereCanonicalHashes[i]);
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
