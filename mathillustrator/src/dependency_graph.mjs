import {curveParameterNames} from './plot_modes.mjs?cut=round48182592770965313038240614751';
/** Shared structural dependency traversal. Ownership edges are explicitly
 * optional: they affect deletion, clipboard and locks, not geometry resolution. */
export function objectDependencies(object,{ownership=true}={}){
 return [...(object.refs||[]),...(ownership&&object.edgeOf?[object.edgeOf]:[])];
}
export function createDependencyGraph(objects,{ownership=true}={}){
 const byId=new Map(),reverse=new Map(),forward=new Map();
 // Validate and snapshot each reference list once. A graph is a structural
 // snapshot, not a live view of mutations made after construction.
 for(const o of objects){
  if(!o||typeof o.id!=='string'||!o.id||byId.has(o.id))throw Error('Invalid or repeated dependency identity.');
  const refs=o.refs,owner=ownership?o.edgeOf:undefined;
  if(refs!==undefined&&(!Array.isArray(refs)||refs.some(id=>typeof id!=='string'||!id)))throw Error('Invalid dependency references.');
  if(owner!==undefined&&(typeof owner!=='string'||!owner))throw Error('Invalid dependency references.');
  const deps=[...(refs??[]),...(owner?[owner]:[])];
  byId.set(o.id,o);forward.set(o.id,deps);
  for(const parent of deps){if(!reverse.has(parent))reverse.set(parent,[]);reverse.get(parent).push(o.id);}
 }
 const parents=id=>forward.get(id)??[];
 function descendants(roots){
  const seen=new Set(roots),queue=[...seen];
  for(let i=0;i<queue.length;i++)for(const child of reverse.get(queue[i])||[])if(!seen.has(child)){seen.add(child);queue.push(child);}
  return seen;
 }
 function ancestors(roots){
  const seen=new Set(roots),queue=[...seen];
  for(let i=0;i<queue.length;i++)for(const parent of parents(queue[i]))if(!seen.has(parent)){seen.add(parent);queue.push(parent);}
  return seen;
 }
 function dependencyOrder(roots,{external=()=>false,missing='Missing object dependency.',cyclic='Cyclic object dependency.'}={}){
  const done=new Set(),active=new Set(),ordered=[];
  for(const root of roots){
   if(done.has(root)||external(root))continue;
   const stack=[{id:root,index:0,deps:null}];
   while(stack.length){
    const f=stack.at(-1);
    if(f.deps===null){if(!byId.has(f.id))throw Error(missing);active.add(f.id);f.deps=parents(f.id);}
    if(f.index<f.deps.length){
     const id=f.deps[f.index++];if(done.has(id)||external(id))continue;
     if(active.has(id))throw Error(cyclic);stack.push({id,index:0,deps:null});
    }else{active.delete(f.id);done.add(f.id);ordered.push(f.id);stack.pop();}
   }
  }
  return ordered;
 }
 return {byId,parents,descendants,ancestors,dependencyOrder};
}
/** Plot dependencies follow the actual expression tokenizer, not word
 * boundaries: e.g. 2k and xk are implicit products, and k2 is a separate
 * slider when present. Geometry formulas use the strict algebra grammar. */
export function objectFormulas(o){
 return [...(o.xyExpr||[]),...Object.values(o.measureExpr||{}),...(['function','implicit','domainColoring'].includes(o.type)?[o.expr]:[]),...(['parametric','vectorField'].includes(o.type)?[o.xExpr,o.yExpr,o.rExpr]:[])];
}
export function usesSlider(o,name,sliderNames=[name]){
 const escaped=name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const pattern=new RegExp('(?:^|[^A-Za-z0-9_])'+escaped+'(?:$|[^A-Za-z0-9_])');
 if([...(o.xyExpr||[]),...Object.values(o.measureExpr||{})].some(f=>typeof f==='string'&&pattern.test(f)))return true;
 const uses=(formula,variables)=>typeof formula==='string'&&curveParameterNames(formula,variables,sliderNames).has(name);
 switch(o.type){
  case 'function':return uses(o.expr,['x']);
  case 'implicit':return typeof o.expr==='string'&&o.expr.split('=').some(f=>uses(f,['x','y']));
  case 'domainColoring':return uses(o.expr,['z','i']);
  case 'vectorField':return uses(o.xExpr,['x','y'])||uses(o.yExpr,['x','y']);
  case 'parametric':{
   const variables=o.parameter?[o.parameter]:['u','v'];
   return uses(o.xExpr,variables)||uses(o.yExpr,variables)||(o.polar===true&&uses(o.rExpr,['t']));
  }
  default:return false;
 }
}
export function sliderDependents(doc,name){
 const graph=createDependencyGraph(doc.objects),names=[...new Set([...(doc.algebra?.sliders||[]).map(s=>s.name),name])];
 return graph.descendants(doc.objects.filter(o=>usesSlider(o,name,names)).map(o=>o.id));
}
function directLockPredicate(doc,graph,externalLocked){
 const sliders=doc.algebra?.sliders||[],locked=sliders.filter(s=>s.locked),names=sliders.map(s=>s.name),external=new Set(externalLocked);
 return key=>{const o=graph.byId.get(key);return external.has(key)||Boolean(o&&(o.locked||locked.some(s=>usesSlider(o,s.name,names))));};
}
// Explain the same direct lock roots used by the existing lock predicate.
export function planarLockSources(doc,id,externalLocked=[]){
 const graph=createDependencyGraph(doc.objects),sliders=doc.algebra?.sliders??[],names=sliders.map(s=>s.name),external=new Set(externalLocked),sources=new Set();
 for(const key of graph.ancestors([id])){
  const o=graph.byId.get(key);
  if(key!==id&&(external.has(key)||o?.locked))sources.add(o?.name??key);
  if(o)for(const s of sliders)if(s.locked&&usesSlider(o,s.name,names))sources.add(s.name);
 }
 return [...sources];
}
export function effectivelyLocked(doc,id,externalLocked=[]){
 const graph=createDependencyGraph(doc.objects);
 return [...graph.ancestors([id])].some(directLockPredicate(doc,graph,externalLocked));
}
/** Compute inherited locks once for a list or multi-object operation. */
export function lockedObjectIds(doc,externalLocked=[]){
 const graph=createDependencyGraph(doc.objects),direct=directLockPredicate(doc,graph,externalLocked);
 return graph.descendants([...externalLocked,...doc.objects.map(o=>o.id).filter(direct)]);
}
