import {pathToFileURL,fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {cpus,totalmem} from 'node:os';
// Optional arguments: absolute or relative paths to baseline/current project roots.
// Without arguments, measure the current checkout. Two warmups, three measured samples.
console.log(JSON.stringify({node:process.version,platform:process.platform,arch:process.arch,cpu:cpus()[0]?.model,logicalCpus:cpus().length,memoryBytes:totalmem()}));
for(const path of (process.argv.length>2?process.argv.slice(2).map(p=>resolve(p)):[fileURLToPath(new URL('../../',import.meta.url))])){
 const {createResolver}=await import(pathToFileURL(path+'/src/model.mjs'));const {stableDepthSortSteps}=await import(pathToFileURL(path+'/src/plot3d.mjs'));
 const objects=[{id:'a',type:'point',xy:[1,0]},{id:'c',type:'point',xy:[0,0]}];for(let i=0;i<6000;i++)objects.push({id:`t${i}`,type:'transformCopy',refs:[i?`t${i-1}`:'a','c'],transform:'rotate',amount:0});
 const times=[],sort=[];for(let j=0;j<5;j++){let t=performance.now();const r=createResolver({objects});if(r.at('t5999')[0]!==1)throw Error('wrong');times.push(performance.now()-t);t=performance.now();for(let i=0;i<200;i++){const a=Array.from({length:3000},(_,k)=>({depth:(k*71)%103}));for(const _ of stableDepthSortSteps(a)){}if(a[0].depth!==0||a.at(-1).depth!==102)throw Error('bad sort');}sort.push(performance.now()-t);}
 console.log(path,JSON.stringify({chainMedian:times.slice(2).sort((a,b)=>a-b)[1],sortMedian:sort.slice(2).sort((a,b)=>a-b)[1]}));
}
