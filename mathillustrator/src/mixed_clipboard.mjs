import {clone,validateDoc} from './model.mjs?cut=show-navigation1';
import {validSliderName,recalculateAlgebra,validateAlgebra} from './algebra.mjs?cut=round1003';
import {captureObjectSelection,pasteObjectSelection} from './object_clipboard.mjs?cut=show-navigation1';
import {captureSpatialMixedSelection,pasteSpatialMixedSelection} from './spatial_clipboard.mjs?cut=show-navigation1';
import {remapCurveSliders} from './plot_modes.mjs?cut=round982';

// Explicitly selected sliders get independent identities. Nonselected sliders
// retain the established destination-binding semantics. No project schema change.
export function captureEditorClipboard(doc,dimension,{geometry=[],plots=[],sliders=[]}={}){
 if(dimension!==2&&dimension!==3)throw Error('Invalid clipboard dimension.');
 const source=doc.algebra?.sliders??[],selected=[...new Set(sliders)].map(name=>source.find(s=>s.name===name));
 if(selected.some(s=>!s))throw Error('Invalid clipboard slider identity.');
 const content=dimension===2?captureObjectSelection(doc,geometry):captureSpatialMixedSelection(doc,geometry,plots);
 if(!content&&!selected.length)return null;
 return {version:3,dimension,content,sliders:clone(selected),sourceNames:source.map(s=>s.name)};
}
function strictRemap(expression,mapping){
 // Consume numeric literals first, so scientific notation cannot be mistaken
 // for a name. Strict expressions require explicit multiplication.
 return expression.replace(/(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|[A-Za-z][A-Za-z0-9_]*/g,token=>mapping.get(token)??token);
}
function expressions(o){return [...(o.xyExpr??[]),...Object.values(o.measureExpr??{}),...(o.xyzExpr??[]),o.transformParameterExpr,o.expr,o.xExpr,o.yExpr,o.rExpr].filter(x=>typeof x==='string');}
function remapPlanar(o,names,mapping,destinationNames){
 if(o.xyExpr)o.xyExpr=o.xyExpr.map(x=>strictRemap(x,mapping));
 if(o.measureExpr)o.measureExpr=Object.fromEntries(Object.entries(o.measureExpr).map(([k,x])=>[k,strictRemap(x,mapping)]));
 const rewrite=(key,vars)=>{o[key]=remapCurveSliders(o[key],vars,names,mapping,destinationNames);};
 if(o.type==='function')rewrite('expr',['x']);
 if(o.type==='implicit')o.expr=o.expr.split('=').map(x=>remapCurveSliders(x,['x','y'],names,mapping,destinationNames)).join('=');
 if(o.type==='domainColoring')rewrite('expr',['z','i']);
 if(o.type==='vectorField'){rewrite('xExpr',['x','y']);rewrite('yExpr',['x','y']);}
 if(o.type==='parametric'){
  const vars=o.parameter?[o.parameter]:['u','v'];rewrite('xExpr',vars);rewrite('yExpr',vars);if(o.polar)rewrite('rExpr',['t']);
 }
}
export function pasteEditorClipboard(doc,clip,{offset=0.5,parameterNames}={}){
 if(!clip||clip.version!==3||![2,3].includes(clip.dimension)||!Array.isArray(clip.sliders)||!Array.isArray(clip.sourceNames)||(!clip.content&&!clip.sliders.length))throw Error('Invalid mixed clipboard.');
 if(clip.sourceNames.length>64||new Set(clip.sourceNames).size!==clip.sourceNames.length||!clip.sourceNames.every(validSliderName))throw Error('Invalid clipboard slider identity.');
 // Validate the original slider snapshots before assigning fresh identities.
 validateAlgebra({algebra:{sliders:clip.sliders}});
 if(clip.sliders.some(s=>!clip.sourceNames.includes(s.name)))throw Error('Invalid clipboard slider identity.');
 const staged=clone(doc),content=clone(clip.content),mapping=new Map();
 const existing=staged.algebra?.sliders??[];
 if(existing.length+clip.sliders.length>64)throw Error('Too many sliders.');
 const spatial=staged.scene3d?.geometry??[],copied=clip.dimension===2?(content?.objects??[]):(content?.geometry?.objects??[]);
 const occupied=new Set([...existing.map(s=>s.name),...clip.sourceNames,...staged.objects.map(o=>o.name),...spatial.flatMap(o=>[o.id,o.name]),...(staged.scene3d?.plots??[]).map(p=>p.name)].filter(Boolean).map(n=>n.toLowerCase()));
 // Adding a variable must not change the tokenization of any existing formula.
 const texts=[...staged.objects,...spatial,...copied].flatMap(expressions).map(x=>x.toLowerCase());
 for(const slider of clip.sliders){
  let name,n=1;do {const suffix='_copy'+n++;name=slider.name.slice(0,40-suffix.length)+suffix;}while(occupied.has(name.toLowerCase())||texts.some(x=>x.includes(name.toLowerCase())));
  mapping.set(slider.name,name);occupied.add(name.toLowerCase());
  const copy={...clone(slider),name};
  if(clip.dimension===2&&offset!==0)copy.xy=copy.xy.map(v=>v+offset);
  staged.algebra??={sliders:[]};staged.algebra.sliders.push(copy);
 }
 if(mapping.size)for(const o of copied){
  if(clip.dimension===2)remapPlanar(o,clip.sourceNames,mapping,staged.algebra.sliders.map(s=>s.name));
  else {if(o.xyzExpr)o.xyzExpr=o.xyzExpr.map(x=>strictRemap(x,mapping));if(o.transformParameterExpr!==undefined)o.transformParameterExpr=strictRemap(o.transformParameterExpr,mapping);}
 }
 const names=new Set();let geometry=[],plots=[];
 if(content){
  if(clip.dimension===2)geometry=pasteObjectSelection(staged,content,{offset});
  else ({geometry,plots}=pasteSpatialMixedSelection(staged,content,{parameterNames:names}));
 }
 recalculateAlgebra(staged,{recoverUndefined:true});validateDoc(staged);
 // Commit only after both dimensions, formulas and capacities are validated.
 Object.assign(doc,staged);
 if(parameterNames)for(const name of names)if(![...mapping.values()].includes(name))parameterNames.add(name);
 return {geometry,plots,sliders:[...mapping.values()]};
}
