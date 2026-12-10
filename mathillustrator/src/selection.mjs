import {plotState} from './plot_capabilities.mjs?cut=round308';
import {POINT_LIKE,pointRole} from './model.mjs?cut=round965';
/** Transient editor selection helpers. Never serialize selection into project JSON. */
export const FILL_TYPES=new Set(['polygon','regularPolygon','ellipse','rectangle','parallelogram','node']);
export const POINT_TYPES=new Set(POINT_LIKE);
export function toggleIds(current,id){
 const next=new Set(current);
 if(id){if(next.has(id))next.delete(id);else next.add(id);}
 return next;
}
/** Window (left to right) selects wholly enclosed; crossing (right to left)
 * selects objects whose visible bounds meet the marquee. */
export function windowSelection(rects,start,end){
 const x1=Math.min(start[0],end[0]),y1=Math.min(start[1],end[1]);
 const x2=Math.max(start[0],end[0]),y2=Math.max(start[1],end[1]);
 if(x2-x1<4||y2-y1<4)return [];
 const crossing=end[0]<start[0],result=[];
 for(const [id,b] of rects){
  if(!id||!b||![b.left,b.top,b.right,b.bottom].every(Number.isFinite)||b.right<b.left||b.bottom<b.top)continue;
  const included=crossing
   ? b.left<=x2&&b.right>=x1&&b.top<=y2&&b.bottom>=y1
   : b.left>=x1&&b.right<=x2&&b.top>=y1&&b.bottom<=y2;
  if(included)result.push(id);
 }
 return result;
}
export function commonValue(objects,property){
 if(!objects.length)return null;
 const first=objects[0].style?.[property];
 return objects.every(o=>o.style?.[property]===first)?first:null;
}
/** Resolve transformed-point styling through the semantic source chain.
 * The optional lookup is deliberately absent for legacy standalone callers. */
export function planarFillable(o,lookup=()=>null,seen=new Set()){
 if(!o||seen.has(o.id))return false;
 if((FILL_TYPES.has(o.type)&&o.type!=='node')||['circle','circleThrough3'].includes(o.type))return true;
 if(['spline','bezier'].includes(o.type))return o.closed===true;
 if(o.type==='freehand')return o.closed===true||['ellipse','polygon'].includes(o.curveShape);
 if(o.type==='transformCopy'){seen.add(o.id);return planarFillable(lookup(o.refs?.[0]),lookup,seen);}
 return false;
}
export function planarLinePatternApplicable(o,lookup=()=>null){
 return !pointRole(o,lookup)&&!plotState(o).raster&&!['freehand','morphism','text','node'].includes(o.type);
}
export function compatibleObjects(objects,property,lookup=()=>null,lockedIds=new Set()){
 return objects.filter(o=>{
  if(o.locked||lockedIds.has(o.id))return false;
  const state=plotState(o);
  if(property==='stroke'&&!state.solidEnabled||property==='width'&&!state.widthEnabled)return false;
  return property==='fill'?(o.type==='node'||planarFillable(o,lookup)):['pointSize','pointShape'].includes(property)?pointRole(o,lookup):property==='linePattern'?planarLinePatternApplicable(o,lookup):property==='width'?!pointRole(o,lookup):['stroke','opacity'].includes(property);
 });
}
