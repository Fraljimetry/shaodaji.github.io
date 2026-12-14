import {captureDependencySnapshot} from './clipboard_snapshot.mjs?cut=round18497050877321458283297104793';
import {createDependencyGraph,objectDependencies} from './dependency_graph.mjs?cut=round18497050877321458283297104793';
import {append,clone,validateDoc} from './model.mjs?cut=round18497050877321458283297104793';
import {remapCurveSliders} from './plot_modes.mjs?cut=round18497050877321458283297104793';
import {recalculateAlgebra,remapScalarNames} from './algebra.mjs?cut=round18497050877321458283297104793';

/** In-editor 2D clipboard. Snapshot the transitive parents of each selected
 * object so copies can be moved independently of the originals. Nothing is
 * written to the operating-system clipboard or the project JSON schema. */
export function captureObjectSelection(doc,selectedIds){
 const graph=createDependencyGraph(doc.objects);
 const snapshot=captureDependencySnapshot(graph,selectedIds,{missing:'Missing clipboard dependency.',cyclic:'Cyclic clipboard dependency.'});
 if(snapshot)snapshot.sourceNames=(doc.algebra?.sliders??[]).map(s=>s.name);
 return snapshot;
}

export function remapPlanar(o,names,mapping,destinationNames){
 if(o.xyExpr)o.xyExpr=o.xyExpr.map(x=>remapScalarNames(x,mapping));
 if(o.measureExpr)o.measureExpr=Object.fromEntries(Object.entries(o.measureExpr).map(([k,x])=>[k,remapScalarNames(x,mapping)]));
 const rewrite=(key,vars)=>{o[key]=remapCurveSliders(o[key],vars,names,mapping,destinationNames);};
 if(o.type==='function')rewrite('expr',['x']);
 if(o.type==='implicit')o.expr=o.expr.split('=').map(x=>remapCurveSliders(x,['x','y'],names,mapping,destinationNames)).join('=');
 if(o.type==='domainColoring')rewrite('expr',['z','i']);
 if(o.type==='vectorField'){rewrite('xExpr',['x','y']);rewrite('yExpr',['x','y']);}
 if(o.type==='parametric'){
  const vars=o.parameter?[o.parameter]:['u','v'];rewrite('xExpr',vars);rewrite('yExpr',vars);if(o.polar)rewrite('rExpr',['t']);
 }
}

/** Mutates a document only after callers arrange rollback (the editor's
 * existing update() does so). Also self-validates to support direct callers. */
export function pasteObjectSelection(doc,clip,{offset=0.5}={}){
 if(!clip||clip.version!==1||!Array.isArray(clip.objects)||!Array.isArray(clip.roots)||!clip.objects.length)throw Error('No compatible objects to paste.');
 if(!Number.isFinite(offset)||Math.abs(offset)>1e6)throw Error('Invalid paste offset.');
 if(doc.objects.length+clip.objects.length>10000)throw Error('Too many objects to paste.');
 const clipboardIds=new Set();
 for(const original of clip.objects){
  if(!original||typeof original.id!=='string'||!/^o[1-9]\d*$/.test(original.id)||clipboardIds.has(original.id))throw Error('Invalid clipboard object identity.');
  clipboardIds.add(original.id);
 }
 if(!clip.roots.length||new Set(clip.roots).size!==clip.roots.length)throw Error('Invalid clipboard root selection.');
 if(clip.roots.some(id=>!clipboardIds.has(id)))throw Error('Missing clipboard root.');
 for(const original of clip.objects){
  for(const ref of objectDependencies(original)){
   if(!clipboardIds.has(ref))throw Error('Clipboard contains external dependency.');
  }
 }
 if(createDependencyGraph(clip.objects).ancestors(clip.roots).size!==clipboardIds.size)throw Error('Unrelated clipboard object.');
 const before=clone(doc),mapped=new Map();
 try{
  for(const original of clip.objects){
   if(mapped.has(original.id))throw Error('Invalid clipboard object identity.');
   const copy=clone(original),oldId=copy.id;
   if(clip.sourceNames)remapPlanar(copy,clip.sourceNames,new Map(),(doc.algebra?.sliders??[]).map(s=>s.name));
   if(copy.refs){copy.refs=copy.refs.map(id=>{if(!mapped.has(id))throw Error('Unordered clipboard dependency.');return mapped.get(id);});}
   if(copy.edgeOf){if(!mapped.has(copy.edgeOf))throw Error('Unordered clipboard dependency.');copy.edgeOf=mapped.get(copy.edgeOf);}
   delete copy.id;delete copy.name;
   // Only intrinsically positioned geometry may be translated. Driven points
   // retain their expressions and update through their copied parents.
   if(offset!==0&&['point','node','text'].includes(copy.type)&&Array.isArray(copy.xy)){
    if(!copy.xyExpr)copy.xy=[copy.xy[0]+offset,copy.xy[1]+offset];
    else if(Array.isArray(copy.xyExpr)&&copy.xyExpr.length===2&&copy.xyExpr.every(v=>typeof v==='string'&&v.trim()!==''&&Number.isFinite(Number(v)))){
     // Algebra-created constant points retain coordinate expressions. Moving
     // the coordinates alone would be undone on the next dependency resolve.
     copy.xyExpr=copy.xyExpr.map(v=>String(Number(v)+offset));
     copy.xy=[copy.xy[0]+offset,copy.xy[1]+offset];
    }
    // Nonconstant expressions keep their exact formula and dependency semantics.
   }
   if(offset!==0&&copy.type==='freehand'){
    for(const field of ['path','rawPath'])if(Array.isArray(copy[field]))copy[field]=copy[field].map(([x,y])=>[x+offset,y+offset]);
   }
   const added=append(doc,copy);mapped.set(oldId,added.id);
  }
  // Formula caches belong to the destination slider values, not the snapshot.
  recalculateAlgebra(doc,{recoverUndefined:true});
  validateDoc(doc);
  return clip.roots.map(id=>mapped.get(id)).filter(Boolean);
 }catch(error){
  for(const key of Object.keys(doc))delete doc[key];
  Object.assign(doc,before);
  throw error;
 }
}
