/** Strict spatial inequality: safe arithmetic only, with bounded input.
 * Empty means no additional restriction. Boundary points are excluded. */
import {parseCurveExpression} from './plot_modes.mjs?cut=round71059057401118319315072415390';
export function compileRegionCondition(source,dimension=3){
 if(source===undefined||source===null||source==='')return null;
 if(typeof source!=='string'||source.length>240)throw Error('Region inequality must be at most 240 characters.');
 const text=source.trim();
 if(!text)throw Error('Region inequality cannot be whitespace. Clear the input to remove it.');
 const match=/^([^<>!=]+)([<>])([^<>!=]+)$/.exec(text);
 if(!match)throw Error('Use one strict inequality, such as x^2+y^2<4 (no ≤, ≥, or chained comparisons).');
 const variables=dimension===2?['x','y']:dimension===3?['x','y','z']:null;
 if(!variables)throw Error('Unsupported region dimension.');
 const left=parseCurveExpression(match[1].trim(),variables),right=parseCurveExpression(match[3].trim(),variables);
 const sign=match[2]==='>'?1:-1;
 return (x,y,z=0)=>{
  let a,b;try{const vars=dimension===2?{x,y}:{x,y,z};a=left(vars);b=right(vars);}catch{return NaN;}
  if(!Number.isFinite(a)||!Number.isFinite(b))return NaN;
  const result=sign*(a-b);return Number.isFinite(result)?result:Math.sign(result)*Number.MAX_VALUE;
 };
}
export function inRegion(condition,x,y,z=0){
 if(!condition)return true;
 return condition(x,y,z)>0;
}
/** Clip a triangle with linear edge interpolation of the inequality value.
 * This is a piecewise-linear approximation to a possibly curved boundary. */
function clipLinearTriangle(triangle,condition,refine=false){
 if(!condition)return [triangle];
 let polygon=triangle.map(point=>({point,value:condition(...point)}));
 const next=[];for(let i=0;i<polygon.length;i++){
  const a=polygon[i],b=polygon[(i+1)%polygon.length],insideA=a.value>0,insideB=b.value>0;
  if(insideA!==insideB&&(refine||(Number.isFinite(a.value)&&Number.isFinite(b.value)))){
   const difference=a.value-b.value;
   // Opposite finite values can have an infinite difference. Normalize only
   // in that case, preserving ordinary interpolation and mesh ordering.
   const scale=Number.isFinite(difference)?1:Math.max(Math.abs(a.value),Math.abs(b.value));
   const t=Math.max(0,Math.min(1,scale===1?a.value/difference:(a.value/scale)/(a.value/scale-b.value/scale)));
   let point=a.point.map((value,j)=>value+(b.point[j]-value)*t);
   if(refine){
    let inside=insideA?a.point:b.point,outside=insideA?b.point:a.point;
    for(let k=0;k<30;k++){const mid=inside.map((v,j)=>v+(outside[j]-v)*.5);if(condition(...mid)>0)inside=mid;else outside=mid;}
    point=inside;
   }
   next.push({point,value:0});
  }
  if(insideB)next.push(b);
 }
 if(next.length<3)return [];
 const faces=[];for(let i=1;i+1<next.length;i++)faces.push([next[0].point,next[i].point,next[i+1].point]);
 return faces;
}

/** Bounded interior probes for nonlinear boundaries; exact affine clipping is
 * retained. Undefined samples are outside. This is not interval arithmetic. */
export function clipConditionTriangle(triangle,condition){
 if(!condition)return [triangle];
 const mid=(a,b)=>a.map((v,i)=>v+(b[i]-v)*.5);
 const out=[];
 function visit(t,values,depth){
  const [a,b,c]=t,ab=mid(a,b),bc=mid(b,c),ca=mid(c,a);
  const probes=[ab,bc,ca],z=probes.map(p=>condition(...p));
  const all=[...values,...z],finite=all.every(Number.isFinite),scale=Math.max(...all.filter(Number.isFinite).map(Math.abs),Number.MIN_VALUE);
  const norm=all.map(v=>v/scale),error=finite?Math.max(...z.map((_,i)=>Math.abs(norm[3+i]-(norm[i]+norm[(i+1)%3])*.5))):Infinity;
  const inside=all.map(v=>v>0),same=inside.every(v=>v===inside[0]);
  if(finite&&error<1e-12){out.push(...clipLinearTriangle(t,condition));return;}
  if(same&&finite&&Math.min(...norm.map(Math.abs))>error*4){if(inside[0])out.push(t);return;}
  if(!all.some(Number.isFinite))return;
  if(depth>=5){
   // Do not fill an unresolved nonlinear cell just because its
   // finite probes happen to be inside. A subcell may hide an excluded strip.
   if(same)return;
   if(values.every(v=>v>0))return;
   out.push(...clipLinearTriangle(t,condition,true));return;
  }
  // Only refine potentially boundary-containing triangles, not the entire mesh.
  visit([a,ab,ca],[values[0],z[0],z[2]],depth+1);
  visit([ab,b,bc],[z[0],values[1],z[1]],depth+1);
  visit([ca,bc,c],[z[2],z[1],values[2]],depth+1);
  visit([ab,bc,ca],z,depth+1);
 }
 visit(triangle,triangle.map(p=>condition(...p)),0);return out;
}
export function segmentInRegion(condition,start,end){
 if(!condition)return true;
 for(let i=0;i<=16;i++){const t=i/16;if(!inRegion(condition,...start.map((v,j)=>v+(end[j]-v)*t)))return false;}
 return true;
}

/** Conservative clipping of sampled planar polylines. No bridge across rejected probes. */
export function restrictPlanarSegments(segments,unproject,bounds,condition){
 if(!condition&&!['xMin','xMax','yMin','yMax'].some(k=>bounds?.[k]!==undefined))return segments;
 const inside=p=>{const [x,y]=unproject(...p);return Number.isFinite(x)&&Number.isFinite(y)&&(!bounds||(x>=(bounds.xMin??-Infinity)&&x<=(bounds.xMax??Infinity)&&y>=(bounds.yMin??-Infinity)&&y<=(bounds.yMax??Infinity)))&&inRegion(condition,x,y);};
 const out=[];for(const segment of segments){let run=[];const flush=()=>{if(run.length>1)out.push(run);run=[];};
 for(let i=1;i<segment.length;i++){const a=segment[i-1],b=segment[i];
 // Subdivide only when a restriction is active, retaining the original
 // sample geometry and avoiding interpolation across discontinuities.
 let prev=a,valid=inside(a);for(let j=1;j<=16;j++){const t=j/16,next=a.map((v,k)=>v+(b[k]-v)*t),ok=inside(next);
 if(valid&&ok){if(!run.length)run.push(prev);run.push(next);}else flush();prev=next;valid=ok;}
 }flush();}return out;
}

/** Domain of a planar plot, independent of its recognized analytic carrier. */
export function planarPlotAdmits(plot,point){
 if(!point||!point.every(Number.isFinite))return false;
 if(!['function','parametric','implicit'].includes(plot?.type))return true;
 const [x,y]=point,b=plot.region;
 if(b&&(x<(b.xMin??-Infinity)||x>(b.xMax??Infinity)||y<(b.yMin??-Infinity)||y>(b.yMax??Infinity)))return false;
 return inRegion(compileRegionCondition(plot.regionCondition,2),x,y);
}
