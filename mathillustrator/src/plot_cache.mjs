import {curveParameterNames} from './plot_modes.mjs?cut=round48182592770965313038240614751';
/** Weighted LRU shared by rendering artifacts and world meshes. */
export function createWeightedCache({maxEntries,maxWeight,weight}){
 if(!Number.isSafeInteger(maxEntries)||maxEntries<0||!Number.isSafeInteger(maxWeight)||maxWeight<0)
  throw new RangeError('Cache limits must be nonnegative safe integers.');
 const entries=new Map();let total=0,hits=0,misses=0;
 return {
  lookup(key){if(!entries.has(key)){misses++;return undefined;}
   const entry=entries.get(key);entries.delete(key);entries.set(key,entry);hits++;return entry.value;},
  store(key,value){const w=weight(value);
   if(entries.has(key)){total-=entries.get(key).weight;entries.delete(key);}
   if(!Number.isSafeInteger(w)||w<0||w>maxWeight||!maxEntries||!maxWeight)return;
   // Evict before adding: total + w can exceed the safe integer range.
   while(entries.size>=maxEntries||total>maxWeight-w){const oldest=entries.keys().next().value;total-=entries.get(oldest).weight;entries.delete(oldest);}
   entries.set(key,{value,weight:w});total+=w;
  },
  keys:()=>entries.keys(),
  stats:()=>({entries:entries.size,weight:total,hits,misses}),
  clear:()=>{entries.clear();total=0;}
 };
}
/** Historical string-only cache interface. */
export function createPlotCache({maxEntries=32,maxCharacters=1200000}={}){
 const cache=createWeightedCache({maxEntries,maxWeight:maxCharacters,weight:value=>typeof value==='string'?value.length:NaN});
 return {get(key,compute){const hit=cache.lookup(key);if(hit!==undefined)return hit;const value=compute();cache.store(key,value);return value;},
  stats(){const {entries,weight:characters,hits,misses}=cache.stats();return {entries,characters,hits,misses};},clear:cache.clear};
}
/** Cache rendering output and its budget status together; neither can outlive the other. */
export function createPlotArtifactCache({maxEntries=32,maxCharacters=1200000}={}){
 const cache=createWeightedCache({maxEntries,maxWeight:maxCharacters,weight:value=>value.content.length});
 return {get(key,compute){const hit=cache.lookup(key);if(hit!==undefined)return hit;
  const artifact=compute();const value=Object.freeze({...artifact,limited:!!artifact.limited});cache.store(key,value);return value;},stats:cache.stats,clear:cache.clear};
}
/** Preserve signed zero in sampling identity without colliding with string values. */
export function samplingKey(value){
 return JSON.stringify(value,(_key,v)=>Object.is(v,-0)?"~negative-zero":
  typeof v==="string"&&v.startsWith("~")?"~"+v:v);
}
/** Match the evaluator's lexical rules, including implicit multiplication and
 * independent-variable shadowing. Unknown plot kinds retain all parameters. */
export function planarSamplingParameters(plot,parameters){
 const specs={function:[['x'],[plot.expr]],implicit:[['x','y'],[plot.expr]],
  domainColoring:[['z','i'],[plot.expr]],parametric:plot.polar?[['t'],[plot.rExpr]]:
   [plot.parameter?[plot.parameter]:['u','v'],[plot.xExpr,plot.yExpr]]};
 if(!Object.hasOwn(specs,plot.type))return parameters;const spec=specs[plot.type];
 const [variables,expressions]=spec,names=Object.keys(parameters),used=new Set();
 try{for(const expression of expressions)for(const part of expression.split('='))
  for(const name of curveParameterNames(part,variables,names))used.add(name);}
 catch{return parameters;} // Preserve conservative identity for malformed legacy input.
 return Object.fromEntries([...used].sort().map(name=>[name,parameters[name]]));
}
/** Explicit sampling dependencies; appearance and selection are not sampling inputs. */
export function plotArtifactKey(plot,parameters,settings,view,size,pixelBudget){
 parameters=planarSamplingParameters(plot,parameters);
 const bounds=Object.fromEntries(['xMin','xMax','yMin','yMax'].filter(k=>plot.region?.[k]!==undefined).map(k=>[k,plot.region[k]]));
 if(plot.type==='domainColoring'||(plot.type==='implicit'&&plot.colorRange===true))return samplingKey([
  plot.type==='implicit'?'implicit-color-range':'domainColoring',plot.expr,bounds,plot.resolution??768,
  plot.colorMode??(plot.type==='implicit'?'range':'phase-modulus'),plot.regionCondition||'',parameters,pixelBudget,
  ['xMin','xMax','yMin','yMax'].every(k=>Number.isFinite(plot.region?.[k]))?null:[view.cx,view.cy,view.scale,size.w,size.h]]);
 return samplingKey([plot.type,plot.expr,plot.xExpr,plot.yExpr,plot.parameter,plot.tMin,plot.tMax,plot.polar,plot.rExpr,bounds,plot.regionCondition||'',
  parameters,settings.plotQuality,settings.plotBudget,settings.implicitGrid,view.cx,view.cy,view.scale,size.w,size.h]);
}
