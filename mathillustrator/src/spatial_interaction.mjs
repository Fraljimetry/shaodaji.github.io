import {createDependencyGraph,sliderDependents,lockedObjectIds} from './dependency_graph.mjs?cut=round311';
import {spatialFormulaNames} from './algebra.mjs?cut=round888';
import {safeCoord3D} from './geometry3d_constructions.mjs?cut=round753';
// Inherited locks prevent direct edits, not mathematical recomputation.
export function spatialLockedIds(objects,sliders=[]){
 const graph=createDependencyGraph(objects),locked=new Set(sliders.filter(s=>s.locked).map(s=>s.name));
 const roots=objects.filter(o=>o.locked||(locked.size&&[...spatialFormulaNames([...(o.xyzExpr??[]),...(o.transformParameterExpr===undefined?[]:[o.transformParameterExpr])],{},true)].some(n=>locked.has(n)))).map(o=>o.id);
 return graph.descendants(roots);
}
const rigidTypes=new Set(['segment','line','ray','arrow','triangle','polygon','plane','circle','sphere','circumsphere','tetrahedron','cuboid','prism','pyramid','cylinder','cone']);
// Only translate independent literal defining points. Never rewrite a formula,
// constraint or transformation to manufacture a free degree of freedom.
export function spatialTranslationPlan(objects,id,sliders=[]){
 const graph=createDependencyGraph(objects),o=graph.byId.get(id),locked=spatialLockedIds(objects,sliders);
 if(!o||locked.has(id)||o.transform||!rigidTypes.has(o.type))return null;
 const refs=[...new Set(o.refs??[])],points=refs.map(r=>graph.byId.get(r));
 if(!points.length||points.some(p=>!p||p.type!=='point'||p.xyzExpr||p.transform||!safeCoord3D(p.xyz)||locked.has(p.id)))return null;
 // Locked downstream constructions still recompute, as in the planar editor.
 return new Map(points.map(p=>[p.id,[...p.xyz]]));
}
export function spatialTranslatedPoints(plan,delta){
 if(!safeCoord3D(delta))return null;
 const result=new Map([...plan].map(([id,xyz])=>[id,xyz.map((v,i)=>v+delta[i])]));
 return [...result.values()].every(safeCoord3D)?result:null;
}

// A group move is all-or-nothing; shared defining points are moved once.
export function spatialGroupTranslationPlan(objects,ids,sliders=[]){
 const graph=createDependencyGraph(objects),locked=spatialLockedIds(objects,sliders),plan=new Map();
 for(const id of new Set(ids)){
  const o=graph.byId.get(id);
  if(!o||locked.has(id))return null;
  const part=o.type==='point'&&!o.xyzExpr&&!o.transform&&safeCoord3D(o.xyz)?new Map([[id,[...o.xyz]]]):spatialTranslationPlan(objects,id,sliders);
  if(!part)return null;
  for(const [key,xyz] of part)plan.set(key,xyz);
 }
 return plan.size?plan:null;
}

// Snap in the active translation plane only; never change the fixed coordinate.
export function spatialSnapExclusions(objects,ids){return createDependencyGraph(objects).descendants(ids);}
export function nearestSpatialSnap(raw,plane,camera,candidates,occluded=()=>false,tolerance=12){
 const axis=plane.normal.indexOf(1),p=camera.project(raw);if(axis<0||!p)return null;
 let best=null,distance=tolerance;
 for(const xyz of candidates){if(!safeCoord3D(xyz)||Math.abs(xyz[axis]-plane.origin[axis])>1e-9)continue;
  const q=camera.project(xyz);if(!q||occluded(q))continue;
  const d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<distance){distance=d;best=[...xyz];best[axis]=plane.origin[axis];}
 }return best;
}

// Exact intersections with the active plane, not screen-space projections
// of off-plane geometry. For coplanar edges use a world-space foot.
export function spatialEdgeSnap(raw,plane,a,b){
 const k=plane.normal.indexOf(1);if(k<0||![raw,a,b].every(safeCoord3D))return [];
 const z=plane.origin[k],u=a[k]-z,v=b[k]-z,d=b.map((x,i)=>x-a[i]);
 let t;
 if(Math.abs(u)<=1e-9&&Math.abs(v)<=1e-9){const n=d.reduce((s,x)=>s+x*x,0);t=n?Math.max(0,Math.min(1,d.reduce((s,x,i)=>s+x*(raw[i]-a[i]),0)/n)):0;}
 else {if(u*v>0||u===v)return [];t=u/(u-v);if(t<0||t>1)return [];}
 const p=a.map((x,i)=>x+t*d[i]);p[k]=z;return [p];
}
// Sphere sections and circle intersections are analytical, including tangency.
export function spatialRoundSnap(raw,plane,shape){
 const k=plane.normal.indexOf(1),c=shape?.center,r=shape?.radius;
 if(k<0||!safeCoord3D(c)||!Number.isFinite(r)||r<=0)return [];
 const h=plane.origin[k]-c[k],ij=[0,1,2].filter(i=>i!==k),n=shape.normal;
 const radial=(center,radius)=>{const p=[...center],dx=raw[ij[0]]-p[ij[0]],dy=raw[ij[1]]-p[ij[1]],l=Math.hypot(dx,dy);p[ij[0]]+=radius*(l?dx/l:1);p[ij[1]]+=radius*(l?dy/l:0);p[k]=plane.origin[k];return [p];};
 if(!n){if(Math.abs(h)>r)return [];const center=[...c];center[k]+=h;return radial(center,Math.sqrt((r-Math.abs(h))*(r+Math.abs(h))));}
 const m=Math.hypot(n[ij[0]],n[ij[1]]);
 if(m<1e-12)return Math.abs(h)<=1e-9?radial(c,r):[];
 const a=-h*n[k]/m,remaining=r*r-h*h-a*a;if(remaining< -32*Number.EPSILON*r*r)return [];
 const x=n[ij[0]]/m,y=n[ij[1]]/m,b=Math.sqrt(Math.max(0,remaining));
 return (b?[b,-b]:[0]).map(t=>{const p=[...c];p[k]=plane.origin[k];p[ij[0]]+=a*x-t*y;p[ij[1]]+=a*y+t*x;return p;});
}

// Selection identities are typed: a plot ID must never alias a geometry ID
// or a slider name. These transient keys are not stored in the project.
export function spatialSelectionKey(kind,id){
 if(!['geometry','plot','slider'].includes(kind)||!['number','string'].includes(typeof id)||id===''||(typeof id==='number'&&!Number.isFinite(id)))throw Error('Invalid spatial selection identity.');
 return JSON.stringify([kind,id]);
}
export function spatialSelectionInventory(doc){
 const entries=new Map();
 for(const [kind,items] of [['geometry',doc.scene3d?.geometry??[]],['plot',doc.scene3d?.plots??[]],['slider',doc.algebra?.sliders??[]]])for(const item of items){
  const id=kind==='slider'?item.name:item.id;entries.set(spatialSelectionKey(kind,id),{kind,id,item});
 }
 return entries;
}
// Pure preflight: no document mutations, no partial result on a blocked edit.
// Spatial plots accept only their own independent variables, not shared sliders.
export function spatialDeletionPlan(doc,keys){
 const inventory=spatialSelectionInventory(doc),geometry=doc.scene3d?.geometry??[],sliders=doc.algebra?.sliders??[],roots=new Set(),plots=new Set(),parameters=new Set(),planar=new Set();
 if(!keys.length)return null;
 for(const key of new Set(keys)){
  const entry=inventory.get(key);if(!entry)return null;
  if(entry.kind==='geometry')roots.add(entry.id);
  else if(entry.kind==='plot'){if(entry.item.locked)return null;plots.add(entry.id);}
  else {if(entry.item.locked)return null;parameters.add(entry.id);}
 }
 const targets=createDependencyGraph(geometry).descendants(roots),locked=spatialLockedIds(geometry,sliders);
 if([...targets].some(id=>locked.has(id)))return null;
 const planarDoc={...doc,objects:doc.objects??[]},planarLocks=lockedObjectIds(planarDoc);
 for(const name of parameters){
  if(geometry.some(o=>spatialFormulaNames([...(o.xyzExpr??[]),...(o.transformParameterExpr===undefined?[]:[o.transformParameterExpr])],{},true).has(name)))return null;
  for(const id of sliderDependents(planarDoc,name)){if(planarLocks.has(id))return null;planar.add(id);}
 }
 return {geometry:targets,plots,sliders:parameters,planar};
}

// Normalize selection against the live inventory, retaining activation order.
export function spatialSelectionTransition(doc,keys,key,mode='replace'){
 const inventory=spatialSelectionInventory(doc),live=[...new Set(keys)].filter(k=>inventory.has(k));
 if(mode==='clear')return [];
 if(!inventory.has(key))return live;
 if(mode==='replace')return [key];
 if(mode==='toggle')return live.includes(key)?live.filter(k=>k!==key):[...live,key];
 throw Error('Invalid spatial selection mode.');
}
