import {createDependencyGraph} from './dependency_graph.mjs?cut=round311';

// Spatial geometry uses the same reference vocabulary as the 2D model.
// Kept separate until the scene persistence and interaction contracts are ready.
export const GEOMETRY3D_TYPES=Object.freeze(['point','midpoint','segment','line','ray','arrow']);
const pointTypes=new Set(['point','midpoint']);
const validId=id=>typeof id==='string'&&id.length>0&&id.length<=128;
export function safeCoord3D(p){
 return Array.isArray(p)&&p.length===3&&[0,1,2].every(i=>Number.isFinite(p[i])&&Math.abs(p[i])<1e9);
}
export function validateGeometry3D(objects){
 if(!Array.isArray(objects))throw Error('Invalid spatial geometry collection.');
 const ids=new Set();
 for(const o of objects){
  if(!o||!validId(o.id)||ids.has(o.id)||!GEOMETRY3D_TYPES.includes(o.type))throw Error('Invalid spatial geometry object.');
  ids.add(o.id);
  if(o.type==='point'){
   if(!safeCoord3D(o.xyz)||o.refs!==undefined)throw Error('Invalid spatial point.');
  }else if(!Array.isArray(o.refs)||o.refs.length!==2||!validId(o.refs[0])||!validId(o.refs[1])||o.xyz!==undefined)throw Error('Invalid spatial references.');
  if(o.edgeOf!==undefined)throw Error('Spatial ownership is not supported yet.');
 }
 const graph=createDependencyGraph(objects,{ownership:false});
 const order=graph.dependencyOrder([...ids]);
 for(const o of objects)for(const id of o.refs||[]){
  if(!pointTypes.has(graph.byId.get(id).type))throw Error('Spatial construction requires point references.');
 }
 return {graph,order};
}
/** Resolve a snapshot; null denotes a temporarily undefined construction. */
export function resolveGeometry3D(objects){
 const {graph,order}=validateGeometry3D(objects),resolved=new Map();
 for(const id of order){
  const o=graph.byId.get(id);
  if(o.type==='point'){resolved.set(id,{xyz:[...o.xyz]});continue;}
  const [a,b]=o.refs.map(ref=>resolved.get(ref)?.xyz);
  if(!a||!b){resolved.set(id,null);continue;}
  if(o.type==='midpoint'){
   resolved.set(id,{xyz:a.map((v,i)=>(v+b[i])/2)});continue;
  }
  const delta=b.map((v,i)=>v-a[i]),length=Math.hypot(...delta);
  resolved.set(id,length===0?null:{a:[...a],b:[...b],d:delta.map(v=>v/length),length,domain:o.type==='line'?'infinite':o.type==='ray'?'ray':'segment'});
 }
 return resolved;
}

// Infinite objects are displayed within the current world region; finite objects
// retain their actual endpoints. Slab clipping uses the resolved unit direction.
export function spatialLineEndpoints(line,bounds){
 if(!line?.d)return null;
 if(line.domain==='segment')return [line.a,line.b];
 let lo=line.domain==='ray'?0:-Infinity,hi=Infinity;
 for(const [i,axis] of ['x','y','z'].entries()){
  const a=line.a[i],d=line.d[i],min=bounds[axis+'Min'],max=bounds[axis+'Max'];
  if(d===0){if(a<min||a>max)return null;continue;}
  const u=(min-a)/d,v=(max-a)/d;
  lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v));
  if(lo>hi)return null;
 }
 return [lo,hi].map(t=>line.a.map((v,i)=>v+t*line.d[i]));
}
