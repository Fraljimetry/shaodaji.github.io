import {performance} from 'node:perf_hooks';
import {createSpatialResolutionCache,resolveGeometry3D} from '../../src/geometry3d_model.mjs';
export function measure(factory){
 const results={};
 for(const workload of ['camera','unrelated','related','geometry','static']){
  const samples=[];
  for(let sample=0;sample<9;sample++){
   const objects=Array.from({length:200},(_,i)=>({id:`p${i}`,type:'point',...(i===0&&workload!=='static'?{xyzExpr:['a','0','0']}:{xyz:[i,1,0]})}));
   const cache=factory(),values={a:1,b:0};cache(objects,values);
   const start=performance.now();
   for(let i=0;i<300;i++){
    if(workload==='unrelated')values.b=i;
    if(workload==='related')values.a=i;
    if(workload==='geometry')objects[1].xyz[0]=i;
    const result=cache(objects,values);
    if(result.get('p0').xyz[0]!== (workload==='static'?0:values.a))throw Error('incorrect result');
    if(workload==='geometry'&&result.get('p1').xyz[0]!==i)throw Error('stale geometry');
   }
   if(sample>1)samples.push(performance.now()-start);
  }
  results[workload]=+samples.sort((a,b)=>a-b)[3].toFixed(2);
 }
 return results;
}
// R720 cache policy, using the same mathematical resolver for comparison.
function previous(){let key=null,result=null;return (objects,values={})=>{
 const next=JSON.stringify([objects,objects.some(o=>o.xyzExpr||o.transformParameterExpr)?values:null]);
 if(next===key)return result;const resolved=resolveGeometry3D(objects,values);key=next;result=resolved;return resolved;
};}
console.log(JSON.stringify({node:process.version,objects:200,iterations:300,before:measure(previous),after:measure(createSpatialResolutionCache)}));
