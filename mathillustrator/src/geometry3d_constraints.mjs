import {sub,dot,cross} from './spatial_vector.mjs?cut=round18497050877321458283297104793';
// Intrinsic coordinates for constrained spatial points. No camera or UI state.
import {safeCoord3D} from './geometry3d_constructions.mjs?cut=round18497050877321458283297104793';
const unit=v=>{const n=Math.hypot(...v);return n>0&&Number.isFinite(n)?v.map(x=>x/n):null;};
const offset=(a,u,t)=>a.map((v,i)=>v+u[i]*t);
const planes=new Set(['plane','parallelPlane','perpendicularPlane','tangentPlane','bisectorPlane','plotTangentPlane']);
const spheres=new Set(['sphere','circumsphere']);
const infinite=new Set(['angleBisector','line','parallelThrough','perpendicularThrough','normalPlane','plotTangent','plotNormal','planeIntersection']);
const circles=new Set(['plotSectionCircle','circle','planeSphereCircle','sphereSphereCircle']);
const linear=new Set([...infinite,'ray','segment','arrow','plotSectionSegment']);
const derivedFrame=type=>type!=='circle'&&circles.has(type)||type!=='plane'&&planes.has(type);
const validFrameNormal=(type,n)=>n===undefined||derivedFrame(type)&&safeCoord3D(n)&&Math.abs(Math.hypot(...n)-1)<1e-10;
// Legacy constraints omit the anchor. New derived-plane/circle constraints
// preserve their initial chart instead of choosing a new coordinate axis at
// each resolution. This cannot be globally continuous at the antipode.
export function spatialConstraintFrame(type,shape){
 return derivedFrame(type)&&safeCoord3D(shape?.normal)?unit(shape.normal)??undefined:undefined;
}
// Derived infinite lines have unit direction but no defining endpoint distance.
const scale=shape=>shape.length??1;
const clamp=(t,min,max)=>Math.max(min,Math.min(max,t));
// Plane and circle frames follow the defining first edge. Derived objects
// without one use an intrinsic chart, independent of camera state.
function legacyFrame(normal){
 const i=normal.map(Math.abs).indexOf(Math.min(...normal.map(Math.abs))),axis=[0,0,0];axis[i]=1;
 const u=unit(cross(axis,normal));return u?[u,cross(normal,u)]:null;
}
function basis(shape,points,type,frameNormal){
 if(derivedFrame(type)){
  if(!shape?.normal||!validFrameNormal(type,frameNormal))return null;
  if(frameNormal===undefined)return legacyFrame(shape.normal);
  const n=unit(shape.normal),initial=unit(frameNormal);if(!n||!initial)return null;
  const [u]=legacyFrame(initial),k=cross(initial,n),sin=Math.hypot(...k),cos=Math.max(-1,Math.min(1,dot(initial,n)));
  // Minimal rotation from the saved normal to the current normal. At an
  // exact antipode choose the initial U axis as the half-turn axis.
  let v=u;
  if(sin>32*Number.EPSILON){const axis=k.map(x=>x/sin),w=cross(axis,u),h=dot(axis,u);v=u.map((x,i)=>cos*x+sin*w[i]+(1-cos)*h*axis[i]);}
  const e=unit(offset(v,n,-dot(v,n)));return e?[e,cross(n,e)]:null;
 }
 if(!shape?.normal||!points?.[0]||!points?.[1])return null;
 const u=unit(sub(points[1],points[0]));
 if(!u)return null;
 const v=unit(cross(shape.normal,u));return v?[u,v]:null;
}
export function spatialConstraintParameters(type,shape,points,xyz,frameNormal){
 if(!shape||!safeCoord3D(xyz)||!validFrameNormal(type,frameNormal))return null;
 if(linear.has(type)){
  const t=dot(sub(xyz,shape.a),shape.d)/scale(shape);
  return [infinite.has(type)?t:type==='ray'?Math.max(0,t):clamp(t,0,1)];
 }
 if(spheres.has(type))return unit(sub(xyz,shape.center));
 const frame=basis(shape,points,type,frameNormal);if(!frame)return null;
 const [u,v]=frame;
 if(planes.has(type)){
  const d=sub(xyz,shape.origin);return [dot(d,u),dot(d,v)];
 }
 if(circles.has(type)){
  const d=sub(xyz,shape.center),x=dot(d,u),y=dot(d,v);
  return Math.hypot(x,y)>shape.radius*1e-12?[Math.atan2(y,x)]:null;
 }
 return null;
}
export function validSpatialConstraint(type,p,frameNormal){
 if(!validFrameNormal(type,frameNormal)||!Array.isArray(p)||!Array.from(p).every(Number.isFinite))return false;
 if(linear.has(type))return p.length===1&&(infinite.has(type)||p[0]>=0)&&(infinite.has(type)||type==='ray'||p[0]<=1);
 if(planes.has(type))return p.length===2;
 if(circles.has(type))return p.length===1;
 return spheres.has(type)&&p.length===3&&Math.abs(Math.hypot(...p)-1)<1e-10;
}
export function resolveSpatialConstraint(type,shape,points,p,frameNormal){
 if(!shape||!validSpatialConstraint(type,p,frameNormal))return null;
 let xyz;
 if(linear.has(type))xyz=offset(shape.a,shape.d,p[0]*scale(shape));
 else if(spheres.has(type))xyz=offset(shape.center,p,shape.radius);
 else {
  const frame=basis(shape,points,type,frameNormal);if(!frame)return null;
  const [u,v]=frame;
  if(planes.has(type))xyz=offset(offset(shape.origin,u,p[0]),v,p[1]);
  else if(circles.has(type))xyz=offset(offset(shape.center,u,shape.radius*Math.cos(p[0])),v,shape.radius*Math.sin(p[0]));
 }
 return safeCoord3D(xyz)?{xyz}:null;
}

// Map a camera ray to intrinsic coordinates; ambiguous edge-on views are rejected.
export function spatialConstraintFromRay(type,shape,points,ray,previous,strictHit=false,frameNormal){
 if(!shape||!ray||!safeCoord3D(ray.origin)||!safeCoord3D(ray.direction))return null;
 const d=unit(ray.direction);if(!d)return null;
 const origin=ray.origin;
 let xyz;
 if(linear.has(type)){
  const w=sub(origin,shape.a),b=dot(d,shape.d),den=1-b*b;
  if(den<=1e-12)return null;
  let t=(dot(w,shape.d)-b*dot(w,d))/den;
  if(!infinite.has(type))t=Math.max(0,t);
  if(type==='segment'||type==='arrow'||type==='plotSectionSegment')t=Math.min(shape.length,t);
  xyz=offset(shape.a,shape.d,t);
 }else if(spheres.has(type)){
  const r=shape.radius;if(!Number.isFinite(r)||r<=0)return null;
  // Work in sphere-local coordinates. Squared microscopic distances underflow,
  // and adding tiny root distances to a long ray parameter loses the branch.
  const w=sub(origin,shape.center),t=-dot(w,d),closest=offset(w,d,t),distance=Math.hypot(...closest);
  if(distance<=r){
   const ratio=distance/r,root=Math.sqrt((1-ratio)*(1+ratio));
   const local=closest.map(v=>v/r),hits=[-root,root].filter(s=>!ray.forwardOnly||t+s*r>=0).map(s=>unit(offset(local,d,s))).filter(Boolean);
   if(!hits.length)return null;
   if(validSpatialConstraint(type,previous,frameNormal))hits.sort((a,b)=>dot(b,previous)-dot(a,previous));
   return hits[0];
  }
  if(strictHit||ray.forwardOnly&&t<0)return null;
  return unit(closest);
 }else if(planes.has(type)||circles.has(type)){
  const den=dot(d,shape.normal);if(Math.abs(den)<=1e-10)return null;
  const t=dot(sub(planes.has(type)?shape.origin:shape.center,origin),shape.normal)/den;
  if(ray.forwardOnly&&t<0)return null;
  xyz=offset(origin,d,t);
 }else return null;
 if(ray.forwardOnly&&dot(sub(xyz,origin),d)<0)return null;
 const parameters=spatialConstraintParameters(type,shape,points,xyz,frameNormal);
 return validSpatialConstraint(type,parameters,frameNormal)&&resolveSpatialConstraint(type,shape,points,parameters,frameNormal)?parameters:null;
}

// Spherical editing keeps the stored Cartesian unit direction canonical.
export function sphereConstraintAngles(p){
 return [Math.atan2(p[1],p[0]),Math.atan2(p[2],Math.hypot(p[0],p[1]))];
}
export function sphereConstraintDirection(azimuth,elevation){
 if(!Number.isFinite(azimuth)||!Number.isFinite(elevation)||Math.abs(elevation)>Math.PI/2)return null;
 const c=Math.cos(elevation);return [c*Math.cos(azimuth),c*Math.sin(azimuth),Math.sin(elevation)];
}
