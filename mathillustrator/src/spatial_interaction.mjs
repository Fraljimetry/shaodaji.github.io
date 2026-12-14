import {spatialPlotParameterNames} from './plot3d.mjs?cut=round18497050877321458283297104793';
import {spatialSolidArity} from './geometry3d_solids.mjs?cut=round18497050877321458283297104793';
import {createDependencyGraph,sliderDependents,lockedObjectIds,planarLockSources} from './dependency_graph.mjs?cut=round18497050877321458283297104793';
import {spatialFormulaNames} from './algebra.mjs?cut=round18497050877321458283297104793';
import {safeCoord3D} from './geometry3d_constructions.mjs?cut=round18497050877321458283297104793';
// Inherited locks prevent direct edits, not mathematical recomputation.
export function spatialLockedIds(objects,sliders=[],plots=[]){return spatialLocks(objects,sliders,createDependencyGraph(objects),plots);}
function spatialLocks(objects,sliders,graph,plots=[]){
 const locked=new Set(sliders.filter(s=>s.locked).map(s=>s.name));
 const lockedPlots=new Set(plots.filter(p=>p.locked||locked.size&&[...spatialPlotParameterNames(p,sliders.map(s=>s.name))].some(n=>locked.has(n))).map(p=>p.id));
 const roots=objects.filter(o=>o.locked||o.plotId!==undefined&&lockedPlots.has(o.plotId)||(locked.size&&[...spatialFormulaNames([...(o.xyzExpr??[]),...(o.transformParameterExpr===undefined?[]:[o.transformParameterExpr]),...(o.radiusExpr===undefined?[]:[o.radiusExpr]),...(o.fractionExpr===undefined?[]:[o.fractionExpr])],{},true)].some(n=>locked.has(n)))).map(o=>o.id);
 return graph.descendants(roots);
}
export function spatialLockSources(objects,id,sliders=[],plots=[]){
 const graph=createDependencyGraph(objects),names=sliders.map(s=>s.name),locked=sliders.filter(s=>s.locked),sources=new Set();
 for(const key of graph.ancestors([id])){
  const o=graph.byId.get(key);if(!o)continue;
  if(key!==id&&o.locked)sources.add(o.name??key);
  const p=plots.find(p=>p.id===o.plotId);
  if(p){if(p.locked)sources.add(p.name??String(p.id));const used=spatialPlotParameterNames(p,names);for(const s of locked)if(used.has(s.name))sources.add(s.name);}
  const used=spatialFormulaNames([...(o.xyzExpr??[]),...(o.transformParameterExpr===undefined?[]:[o.transformParameterExpr]),...(o.radiusExpr===undefined?[]:[o.radiusExpr]),...(o.fractionExpr===undefined?[]:[o.fractionExpr])],{},true);
  for(const s of locked)if(used.has(s.name))sources.add(s.name);
 }
 return [...sources];
}
const rigidTypes=new Set(['segment','line','ray','arrow','triangle','polygon','plane','circle','sphere','circumsphere',...Object.keys(spatialSolidArity)]);
// Only translate independent literal defining points. Never rewrite a formula,
// constraint or transformation to manufacture a free degree of freedom.
export function spatialTranslationPlan(objects,id,sliders=[]){
 const graph=createDependencyGraph(objects);return translationPlan(graph,id,spatialLocks(objects,sliders,graph));
}
function translationPlan(graph,id,locked){
 const o=graph.byId.get(id);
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
 const graph=createDependencyGraph(objects),locked=spatialLocks(objects,sliders,graph),plan=new Map();
 for(const id of new Set(ids)){
  const o=graph.byId.get(id);
  if(!o||locked.has(id))return null;
  const part=o.type==='point'&&!o.xyzExpr&&!o.transform&&safeCoord3D(o.xyz)?new Map([[id,[...o.xyz]]]):translationPlan(graph,id,locked);
  if(!part)return null;
  for(const [key,xyz] of part)plan.set(key,xyz);
 }
 return plan.size?plan:null;
}

// Snap in the active translation plane only; never change the fixed coordinate.
export function spatialSnapExclusions(objects,ids){return createDependencyGraph(objects).descendants(ids);}
// Relative roundoff only: a fixed world-space epsilon silently flattens
// microscopic off-plane geometry. Construction planes have one unit axis.
const snapAxis=plane=>safeCoord3D(plane?.origin)&&safeCoord3D(plane?.normal)?plane.normal.findIndex((v,i)=>v===1&&plane.normal.every((w,j)=>i===j||w===0)):-1;
const onPlane=(value,origin)=>Math.abs(value-origin)<=32*Number.EPSILON*Math.max(Math.abs(value),Math.abs(origin));
const finiteProjection=p=>Array.isArray(p)&&Number.isFinite(p[0])&&Number.isFinite(p[1]);
export function nearestSpatialSnap(raw,plane,camera,candidates,occluded=()=>false,tolerance=12){
 const axis=snapAxis(plane);if(axis<0||!safeCoord3D(raw)||!Number.isFinite(tolerance)||tolerance<=0)return null;
 const p=camera.project(raw);if(!finiteProjection(p))return null;
 let best=null,distance=tolerance;
 for(const xyz of candidates){if(!safeCoord3D(xyz)||!onPlane(xyz[axis],plane.origin[axis]))continue;
  const exact=[...xyz];exact[axis]=plane.origin[axis];
  const q=camera.project(exact);if(!finiteProjection(q)||occluded(q))continue;
  const d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<distance){distance=d;best=exact;}
 }return best;
}

// Exact intersections with the active plane, not screen-space projections
// of off-plane geometry. For coplanar edges use a normalized world-space foot.
export function spatialEdgeSnap(raw,plane,a,b){
 const k=snapAxis(plane);if(k<0||![raw,a,b].every(safeCoord3D))return [];
 const z=plane.origin[k],u=onPlane(a[k],z)?0:a[k]-z,v=onPlane(b[k],z)?0:b[k]-z,d=b.map((x,i)=>x-a[i]);
 let t;
 if(u===0&&v===0){const n=Math.hypot(...d);t=n?Math.max(0,Math.min(1,d.reduce((s,x,i)=>s+(x/n)*(raw[i]-a[i]),0)/n)):0;}
 else {if((u>0&&v>0)||(u<0&&v<0)||u===v)return [];t=u/(u-v);if(t<0||t>1)return [];}
 const p=a.map((x,i)=>x+t*d[i]);p[k]=z;return safeCoord3D(p)?[p]:[];
}
// Sphere sections and circle intersections are analytical, including tangency.
export function spatialRoundSnap(raw,plane,shape){
 const k=snapAxis(plane),c=shape?.center,r=shape?.radius;
 if(k<0||!safeCoord3D(raw)||!safeCoord3D(c)||!Number.isFinite(r)||r<=0)return [];
 const h=plane.origin[k]-c[k],ij=[0,1,2].filter(i=>i!==k),n=shape.normal;
 const radial=(center,radius)=>{const p=[...center],dx=raw[ij[0]]-p[ij[0]],dy=raw[ij[1]]-p[ij[1]],l=Math.hypot(dx,dy);p[ij[0]]+=radius*(l?dx/l:1);p[ij[1]]+=radius*(l?dy/l:0);p[k]=plane.origin[k];return safeCoord3D(p)?[p]:[];};
 if(!n){if(Math.abs(h)>r)return [];const center=[...c];center[k]=plane.origin[k];return radial(center,r*Math.sqrt((r-Math.abs(h))/r)*Math.sqrt(1+Math.abs(h)/r));}
 if(!safeCoord3D(n))return [];
 const m=Math.hypot(n[ij[0]],n[ij[1]]);
 if(m===0)return onPlane(c[k],plane.origin[k])?radial(c,r):[];
 if(Math.abs(h)>r)return [];
 // Work with normalized lengths so a circle of radius 1e-200 is still a circle.
 const hr=h/r,ratio=hr/m,a=-ratio*n[k],remaining=(1-Math.abs(ratio))*(1+Math.abs(ratio));if(!Number.isFinite(remaining)||remaining< -32*Number.EPSILON)return [];
 const x=n[ij[0]]/m,y=n[ij[1]]/m,b=Math.sqrt(Math.max(0,remaining));
 return (b?[b,-b]:[0]).map(t=>{const p=[...c];p[k]=plane.origin[k];p[ij[0]]+=r*(a*x-t*y);p[ij[1]]+=r*(a*y+t*x);return p;}).filter(safeCoord3D);
}

// Selection identities are typed: a plot ID must never alias a geometry ID
// or a slider name. These transient keys are not stored in the project.
export function spatialSelectionKey(kind,id){
 if(!['geometry','plot','slider'].includes(kind)||!['number','string'].includes(typeof id)||id===''||(typeof id==='number'&&!Number.isFinite(id)))throw Error('Invalid spatial selection identity.');
 return JSON.stringify([kind,id]);
}
// A shared editor identity inventory. Planar plots are model objects; spatial
// plots have a distinct ID namespace. Shared sliders retain their own namespace.
export function editorSelectionInventory(doc,dimension){
 if(dimension!==2&&dimension!==3)throw Error('Invalid editor dimension.');
 const entries=new Map(),families=dimension===2?[['geometry',doc.objects??[]]]:[['geometry',doc.scene3d?.geometry??[]],['plot',doc.scene3d?.plots??[]]];
 for(const [kind,items] of [...families,['slider',doc.algebra?.sliders??[]]])for(const item of items){
  const id=kind==='slider'?item.name:item.id;entries.set(spatialSelectionKey(kind,id),{kind,id,item});
 }
 return entries;
}
export function spatialSelectionInventory(doc){return editorSelectionInventory(doc,3);}
export function invertedEditorSelection(doc,dimension,keys){
 const selected=new Set(keys);return [...editorSelectionInventory(doc,dimension)].filter(([key])=>!selected.has(key)).map(([,entry])=>entry);
}
// Direct spatial users of a shared slider, using the same formula semantics as deletion preflight.
export function spatialSliderUsers(doc,name,removedPlots=new Set()){
 const names=(doc.algebra?.sliders??[]).map(s=>s.name);
 return [...(doc.scene3d?.geometry??[]).filter(o=>spatialFormulaNames([...(o.xyzExpr??[]),...(o.transformParameterExpr===undefined?[]:[o.transformParameterExpr]),...(o.radiusExpr===undefined?[]:[o.radiusExpr]),...(o.fractionExpr===undefined?[]:[o.fractionExpr])],{},true).has(name)),...(doc.scene3d?.plots??[]).filter(p=>!removedPlots.has(p.id)&&spatialPlotParameterNames(p,names).has(name))];
}
export function spatialSliderDeletionReason(doc,name,removedPlots){
 const users=spatialSliderUsers(doc,name,removedPlots);
 return users.length?`Cannot delete ${name} — used by 3D objects: ${users.map(o=>o.name??String(o.id)).join(', ')}.`:null;
}
// Pure preflight: no document mutations, no partial result on a blocked edit.
// Shared slider deletion protects dependent plots.
export function spatialDeletionPlan(doc,keys,{externalPlanarLocks=[],onBlocked=()=>{}}={}){
 const inventory=spatialSelectionInventory(doc),geometry=doc.scene3d?.geometry??[],sliders=doc.algebra?.sliders??[],roots=new Set(),plots=new Set(),parameters=new Set(),planar=new Set();
 if(!keys.length)return null;
 for(const key of new Set(keys)){
  const entry=inventory.get(key);if(!entry){onBlocked("The selection has changed. Select the objects again.");return null;}
  if(entry.kind==='geometry')roots.add(entry.id);
  else if(entry.kind==='plot'){if(entry.item.locked){onBlocked(`Unlock ${entry.item.name??entry.id} first`);return null;}plots.add(entry.id);}
  else {if(entry.item.locked){onBlocked(`Unlock ${entry.item.name??entry.id} first`);return null;}parameters.add(entry.id);}
 }
 const scenePlots=doc.scene3d?.plots??[];
 for(const o of geometry)if(o.plotId!==undefined&&plots.has(o.plotId))roots.add(o.id);
 const targets=createDependencyGraph(geometry).descendants(roots),locked=spatialLockedIds(geometry,sliders,scenePlots);
 if([...targets].some(id=>locked.has(id))){const names=new Set(geometry.filter(o=>targets.has(o.id)&&locked.has(o.id)).flatMap(o=>[...(o.locked?[o.name??o.id]:[]),...spatialLockSources(geometry,o.id,sliders,scenePlots)]));onBlocked(`Unlock ${[...names].join(", ")} first`);return null;}
 const planarDoc={...doc,objects:doc.objects??[]},planarLocks=lockedObjectIds(planarDoc,externalPlanarLocks);
 for(const name of parameters){
  const reason=spatialSliderDeletionReason(doc,name,plots);if(reason){onBlocked(reason);return null;}
  for(const id of sliderDependents(planarDoc,name)){if(planarLocks.has(id)){onBlocked(planarDeletionLockReason(planarDoc,new Set([id]),planarLocks,externalPlanarLocks));return null;}planar.add(id);}
 }
 return {geometry:targets,plots,sliders:parameters,planar};
}
function planarDeletionLockReason(doc,targets,locked,external){
 const names=new Set(doc.objects.filter(o=>targets.has(o.id)&&locked.has(o.id)).flatMap(o=>[...(o.locked?[o.name??o.id]:[]),...planarLockSources(doc,o.id,external)]));
 return `Unlock ${[...names].join(', ')} first`;
}
// Planar geometry and shared sliders use one deletion transaction. Slider
// preflight is shared with the spatial editor so a cross-dimensional dependent
// or inherited lock cannot be bypassed by switching the active dimension.
export function planarDeletionPlan(doc,keys,{externalPlanarLocks=[],onBlocked=()=>{}}={}){
 const inventory=editorSelectionInventory(doc,2),roots=new Set(),sliderKeys=[];
 if(!keys.length)return null;
 for(const key of new Set(keys)){
  const entry=inventory.get(key);if(!entry){onBlocked("The selection has changed. Select the objects again.");return null;}
  if(entry.kind==='slider')sliderKeys.push(key);else roots.add(entry.id);
 }
 const planarDoc={...doc,objects:doc.objects??[]},targets=createDependencyGraph(planarDoc.objects).descendants(roots);
 const parameterPlan=sliderKeys.length?spatialDeletionPlan(doc,sliderKeys,{externalPlanarLocks,onBlocked}):{planar:new Set(),sliders:new Set()};
 if(!parameterPlan)return null;
 for(const id of parameterPlan.planar)targets.add(id);
 const locked=lockedObjectIds(planarDoc,externalPlanarLocks);
 if([...targets].some(id=>locked.has(id))){onBlocked(planarDeletionLockReason(planarDoc,targets,locked,externalPlanarLocks));return null;}
 return {planar:targets,sliders:parameterPlan.sliders};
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
