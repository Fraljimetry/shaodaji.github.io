/** Scale-equivariant predicates for finite 2D construction geometry.
 * This is a world-space numerical contract, never a pixel hit tolerance.
 * Magnitudes are computed from local differences, not world-origin coordinates.
 */
export const finitePoint=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite);
export function distinctPoints(a,b){
 if(!finitePoint(a)||!finitePoint(b))return false;
 const dx=b[0]-a[0],dy=b[1]-a[1];
 return Number.isFinite(dx)&&Number.isFinite(dy)&&(dx!==0||dy!==0);
}
export function independentEdges(a,b,c){
 if(![a,b,c].every(finitePoint))return false;
 const ux=b[0]-a[0],uy=b[1]-a[1],vx=c[0]-b[0],vy=c[1]-b[1];
 if(![ux,uy,vx,vy].every(Number.isFinite))return false;
 const u=Math.max(Math.abs(ux),Math.abs(uy)),v=Math.max(Math.abs(vx),Math.abs(vy));
 if(!(u>0&&v>0))return false;
 // Normalize each edge independently before multiplying: the determinant
 // otherwise underflows for valid microscopic parallelograms.
 const product1=(ux/u)*(vy/v),product2=(uy/u)*(vx/v);
 const cross=product1-product2;
 const error=32*Number.EPSILON*(Math.abs(product1)+Math.abs(product2));
 return Number.isFinite(cross)&&Math.abs(cross)>error;
}
export function perpendicularHeightNonzero(a,b,c){
 if(![a,b,c].every(finitePoint))return false;
 const ux=b[0]-a[0],uy=b[1]-a[1],vx=c[0]-b[0],vy=c[1]-b[1];
 const len=Math.hypot(ux,uy);
 if(!(len>0)||!Number.isFinite(len))return false;
 const h=(-uy/len)*vx+(ux/len)*vy;
 // Compare normalized height against cancellation in its two summands.
 const err=32*Number.EPSILON*(Math.abs((-uy/len)*vx)+Math.abs((ux/len)*vy));
 return Number.isFinite(h)&&Math.abs(h)>err;
}

/** Shared focal ellipse parameters for model and sampled geometry. */
export function focalEllipseParameters(p){
 if(!Array.isArray(p)||p.length!==3||!p.every(finitePoint))return null;
 const [f1,f2,q]=p,dx=f2[0]-f1[0],dy=f2[1]-f1[1];
 // Preserve the ordinary-scale result, but halve before an overflowing sum.
 const halfSum=(x,y)=>Number.isFinite(x+y)?(x+y)/2:x/2+y/2;
 const halfDistance=(x,y)=>{
  const d=Math.hypot(x[0]-y[0],x[1]-y[1]);
  return Number.isFinite(d)?d/2:Math.hypot(x[0]/2-y[0]/2,x[1]/2-y[1]/2);
 };
 const c=halfDistance(f1,f2),d1=Math.hypot(q[0]-f1[0],q[1]-f1[1]),d2=Math.hypot(q[0]-f2[0],q[1]-f2[1]);
 const a=Number.isFinite(d1)&&Number.isFinite(d2)?halfSum(d1,d2):halfDistance(q,f1)+halfDistance(q,f2);
 if(!Number.isFinite(a)||!Number.isFinite(c)||!(a>c&&a-c>64*Number.EPSILON*a))return null;
 // Divide before multiplying to keep the radicand dimensionless.
 const b=c===0?a:a*Math.sqrt(((a-c)/a)*(1+c/a));
 const cx=halfSum(f1[0],f2[0]),cy=halfSum(f1[1],f2[1]);
 if(!Number.isFinite(b)||b<=0||![cx,cy].every(Number.isFinite))return null;
 return {cx,cy,rx:a,ry:b,angle:Number.isFinite(dx)&&Number.isFinite(dy)?Math.atan2(dy,dx):Math.atan2(f2[1]/2-f1[1]/2,f2[0]/2-f1[0]/2)};
}

/** Shared analytic line/circle intersection for legacy and unified tools. */
export function lineCircleRoots(line,circle){
 const bounded=v=>Number.isFinite(v)&&Math.abs(v)<1e9;
 const boundedPoint=p=>finitePoint(p)&&p.every(bounded);
 const inside=(line,u)=>{
  if(line.domain==='infinite')return true;
  if(!Number.isFinite(u))return false;
  const length=line.length;
  if(line.domain==='segment'&&(!Number.isFinite(length)||length<0))return false;
  const tolerance=8*Number.EPSILON*Math.max(Math.abs(u),line.domain==='segment'?Math.abs(length):0);
  return u>=-tolerance&&(line.domain==='ray'||u<=length+tolerance);
 };
 const empty={minus:null,plus:null,tangent:false};
 if(!line||!circle||!boundedPoint(line.a)||!boundedPoint(line.d)||!boundedPoint(circle.center)||
    !bounded(circle.radius)||circle.radius<=0)return empty;
 const unit=Math.hypot(...line.d);
 if(Math.abs(unit-1)>1e-8)return empty;
 const dx=line.d[0]/unit,dy=line.d[1]/unit;
 const qx=line.a[0]-circle.center[0],qy=line.a[1]-circle.center[1];
 const t=-(qx*dx+qy*dy);
 const signedPerpendicular=qx*dy-qy*dx;
 const perpendicular=Math.abs(signedPerpendicular);
 if(!Number.isFinite(perpendicular)||perpendicular>circle.radius)return empty;
 const gap=circle.radius-perpendicular;
 const squared=gap*(circle.radius+perpendicular);
 // Preserve ordinary rounding, but avoid zero/subnormal squared lengths.
 const h=squared>=2**-1022?Math.sqrt(squared):Math.sqrt(gap)*Math.sqrt(circle.radius+perpendicular);
 const tangent=gap===0;
 // Reconstruct in the circle's local frame, not by subtracting a distant
 // line origin from its large intersection parameter. The latter can erase
 // both roots of a microscopic circle even when their coordinates are finite.
 const point=offset=>{
  if(!inside(line,t+offset))return null;
  const p=[circle.center[0]+(signedPerpendicular*dy+offset*dx),
   circle.center[1]+(-signedPerpendicular*dx+offset*dy)];
  return boundedPoint(p)?p.map(v=>v===0?0:v):null;
 };
 return {minus:point(-h),plus:point(h),tangent};
}
