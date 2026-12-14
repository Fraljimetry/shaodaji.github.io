import {captureDependencySnapshot} from './clipboard_snapshot.mjs?cut=round18497050877321458283297104793';
import {validate3D,remapSpatialPlot,spatialPlotParameterNames} from './plot3d.mjs?cut=round18497050877321458283297104793';
import {validateGeometry3D} from './geometry3d_model.mjs?cut=round18497050877321458283297104793';
import {scalarValues,spatialFormulaNames} from './algebra.mjs?cut=round18497050877321458283297104793';
import {clone} from './project_snapshot.mjs?cut=round18497050877321458283297104793';
const formulas=o=>[...(o.xyzExpr??[]),...(o.transformParameterExpr===undefined?[]:[o.transformParameterExpr]),...(o.radiusExpr===undefined?[]:[o.radiusExpr]),...(o.fractionExpr===undefined?[]:[o.fractionExpr])];
export function captureSpatialSelection(doc,ids){
 const {graph}=validateGeometry3D(doc.scene3d?.geometry??[]);
 return captureDependencySnapshot(graph,ids);
}
// Spatial copies are in place: a translation is not well-defined for a mixture
// of absolute formulas, constraints and transformations. Parameters are shared
// by explicit name with the destination document; missing names reject paste.
export function pasteSpatialSelection(doc,clip,{parameterNames,plotMapping}={}){
 if(!clip||clip.version!==1||!Array.isArray(clip.roots)||!clip.roots.length||new Set(clip.roots).size!==clip.roots.length||!Array.isArray(clip.objects))throw Error('Invalid spatial clipboard.');
 const {graph}=validateGeometry3D(clip.objects);
 const order=graph.dependencyOrder(clip.roots);
 if(order.length!==clip.objects.length)throw Error('Unrelated spatial clipboard object.');
 const current=doc.scene3d?.geometry??[];
 if(!doc.scene3d||current.length+order.length>1000)throw Error('Spatial geometry limit reached.');
 const values=scalarValues(doc),occupied=new Set([...current.flatMap(o=>[o.id,o.name]),...Object.keys(values)]),mapped=new Map(),added=[];
 const names=new Set();
 let n=1;
 for(const id of order){
  const copy=clone(graph.byId.get(id));for(const name of spatialFormulaNames(formulas(copy),values))names.add(name);
  while(occupied.has(`g${n}`))n++;
  copy.id=`g${n++}`;occupied.add(copy.id);mapped.set(id,copy.id);delete copy.name;
  if(copy.refs)copy.refs=copy.refs.map(ref=>mapped.get(ref));
  if(copy.plotId!==undefined){if(!plotMapping?.has(copy.plotId))throw Error('Missing spatial clipboard plot dependency.');copy.plotId=plotMapping.get(copy.plotId);}
  added.push(copy);
 }
 validateGeometry3D([...current,...added]);
 doc.scene3d.geometry=[...current,...added];
 if(parameterNames)for(const name of names)parameterNames.add(name);
 return clip.roots.map(id=>mapped.get(id));
}

// A mixed clipboard owns geometry dependency closure and independent plot snapshots.
// Stage everything in a private scene so a bad plot cannot leave pasted geometry.
export function captureSpatialMixedSelection(doc,geometryIds,plotIds){
 const geometry=captureSpatialSelection(doc,geometryIds);
 const dependencyIds=(geometry?.objects??[]).filter(o=>o.plotId!==undefined).map(o=>o.plotId);
 const plots=[...new Set([...plotIds,...dependencyIds])].map(id=>doc.scene3d?.plots?.find(p=>p.id===id));
 if(plots.some(p=>!p))throw Error('Invalid spatial clipboard.');
 if(!geometry&&!plots.length)return null;
 return {version:2,geometry,plots:clone(plots),sourceNames:Object.keys(scalarValues(doc))};
}
export function pasteSpatialMixedSelection(doc,clip,{parameterNames}={}){
 if(!doc.scene3d||!clip||clip.version!==2||!Array.isArray(clip.plots)||(!clip.geometry&&!clip.plots.length))throw Error('Invalid spatial clipboard.');
 const staged={...doc,scene3d:clone(doc.scene3d)},scene=staged.scene3d,names=new Set();
 const occupied=new Set([...scene.plots.map(p=>p.name),...(scene.geometry??[]).map(o=>o.name)].filter(Boolean).map(n=>n.toLowerCase()));
 const plots=[],sourceIds=new Set(),plotMapping=new Map();
 for(const source of clip.plots){
  if(!source||!Number.isSafeInteger(source.id)||source.id<1||sourceIds.has(source.id))throw Error('Invalid spatial clipboard plot identity.');
  sourceIds.add(source.id);
  const p=clone(source);const destination=Object.keys(scalarValues(doc));if(clip.sourceNames)remapSpatialPlot(p,clip.sourceNames,new Map(),destination);for(const name of spatialPlotParameterNames(p,destination))names.add(name);p.id=scene.nextId++;
  let name=`Plot_${p.id}`,suffix=1;while(occupied.has(name.toLowerCase()))name=`Plot_${p.id}_${suffix++}`;
  p.name=name;occupied.add(name.toLowerCase());scene.plots.push(p);plots.push(p.id);plotMapping.set(source.id,p.id);
 }
 const geometry=clip.geometry?pasteSpatialSelection(staged,clip.geometry,{parameterNames:names,plotMapping}):[];
 validate3D(scene,scalarValues(doc));
 if(scene.geometry!==undefined)doc.scene3d.geometry=scene.geometry;
 doc.scene3d.plots=scene.plots;doc.scene3d.nextId=scene.nextId;
 if(parameterNames)for(const name of names)parameterNames.add(name);
 return {geometry,plots};
}
