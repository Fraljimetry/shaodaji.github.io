import {validateGeometry3D} from './geometry3d_model.mjs?cut=round753';
import {scalarValues,spatialFormulaNames} from './algebra.mjs?cut=round705';
const clone=x=>JSON.parse(JSON.stringify(x));
const formulas=o=>[...(o.xyzExpr??[]),...(o.transformParameterExpr===undefined?[]:[o.transformParameterExpr])];
export function captureSpatialSelection(doc,ids){
 const {graph}=validateGeometry3D(doc.scene3d?.geometry??[]);
 const roots=[...new Set(ids)].filter(id=>graph.byId.has(id));if(!roots.length)return null;
 const objects=graph.dependencyOrder(roots).map(id=>clone(graph.byId.get(id)));
 return {version:1,roots,objects};
}
// Spatial copies are in place: a translation is not well-defined for a mixture
// of absolute formulas, constraints and transformations. Parameters are shared
// by explicit name with the destination document; missing names reject paste.
export function pasteSpatialSelection(doc,clip,{parameterNames}={}){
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
  added.push(copy);
 }
 validateGeometry3D([...current,...added]);
 doc.scene3d.geometry=[...current,...added];
 if(parameterNames)for(const name of names)parameterNames.add(name);
 return clip.roots.map(id=>mapped.get(id));
}
