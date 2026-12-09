// Intrinsic coordinates for constrained spatial points. No camera or UI state.
import {safeCoord3D} from './geometry3d_constructions.mjs?cut=round653';
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
const unit=v=>{const n=Math.hypot(...v);return n>0&&Number.isFinite(n)?v.map(x=>x/n):null;};
const offset=(a,u,t)=>a.map((v,i)=>v+u[i]*t);
const planes=new Set(['plane','parallelPlane','perpendicularPlane','tangentPlane','bisectorPlane']);
const spheres=new Set(['sphere','circumsphere']);
const infinite=new Set(['angleBisector','line','parallelThrough','perpendicularThrough','normalPlane','planeIntersection']);
const circles=new Set(['circle','planeSphereCircle','sphereSphereCircle']);
const linear=new Set([...infinite,'ray','segment','arrow']);
// Derived infinite lines have unit direction but no defining endpoint distance.
const scale=shape=>shape.length??1;
const clamp=(t,min,max)=>Math.max(min,Math.min(max,t));
// Plane and circle frames follow the defining first edge, avoiding a camera-dependent basis.
function basis(shape,points,type){
 if(type!=='circle'&&circles.has(type)||type!=='plane'&&planes.has(type)){
  if(!shape?.normal)return null;
  const n=shape.normal,i=n.map(Math.abs).indexOf(Math.min(...n.map(Math.abs)));
  const axis=[0,0,0];axis[i]=1;
  const u=unit(cross(axis,n));return u?[u,cross(n,u)]:null;
 }
 if(!shape?.normal||!points?.[0]||!points?.[1])return null;
 const u=unit(sub(points[1],points[0]));
 if(!u)return null;
 const v=unit(cross(shape.normal,u));return v?[u,v]:null;
}
export function spatialConstraintParameters(type,shape,points,xyz){
 if(!shape||!safeCoord3D(xyz))return null;
 if(linear.has(type)){
  const t=dot(sub(xyz,shape.a),shape.d)/scale(shape);
  return [infinite.has(type)?t:type==='ray'?Math.max(0,t):clamp(t,0,1)];
 }
 if(spheres.has(type))return unit(sub(xyz,shape.center));
 const frame=basis(shape,points,type);if(!frame)return null;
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
export function validSpatialConstraint(type,p){
 if(!Array.isArray(p)||!p.every(Number.isFinite))return false;
 if(linear.has(type))return p.length===1&&(infinite.has(type)||p[0]>=0)&&(infinite.has(type)||type==='ray'||p[0]<=1);
 if(planes.has(type))return p.length===2;
 if(circles.has(type))return p.length===1;
 return spheres.has(type)&&p.length===3&&Math.abs(Math.hypot(...p)-1)<1e-10;
}
export function resolveSpatialConstraint(type,shape,points,p){
 if(!shape||!validSpatialConstraint(type,p))return null;
 let xyz;
 if(linear.has(type))xyz=offset(shape.a,shape.d,p[0]*scale(shape));
 else if(spheres.has(type))xyz=offset(shape.center,p,shape.radius);
 else {
  const frame=basis(shape,points,type);if(!frame)return null;
  const [u,v]=frame;
  if(planes.has(type))xyz=offset(offset(shape.origin,u,p[0]),v,p[1]);
  else if(circles.has(type))xyz=offset(offset(shape.center,u,shape.radius*Math.cos(p[0])),v,shape.radius*Math.sin(p[0]));
 }
 return safeCoord3D(xyz)?{xyz}:null;
}

// Map a camera ray to intrinsic coordinates; ambiguous edge-on views are rejected.
export function spatialConstraintFromRay(type,shape,points,ray,previous,strictHit=false){
 if(!shape||!ray||!safeCoord3D(ray.origin)||!safeCoord3D(ray.direction))return null;
 const d=unit(ray.direction);if(!d)return null;
 const origin=ray.origin;
 let xyz;
 if(linear.has(type)){
  const w=sub(origin,shape.a),b=dot(d,shape.d),den=1-b*b;
  if(den<=1e-12)return null;
  let t=(dot(w,shape.d)-b*dot(w,d))/den;
  if(!infinite.has(type))t=Math.max(0,t);
  if(type==='segment'||type==='arrow')t=Math.min(shape.length,t);
  xyz=offset(shape.a,shape.d,t);
 }else if(spheres.has(type)){
  const w=sub(origin,shape.center),t=-dot(w,d),closest=offset(origin,d,t);
  const delta=shape.radius**2-dot(sub(closest,shape.center),sub(closest,shape.center));
  if(delta>=0){
   const root=Math.sqrt(delta),hits=[t-root,t+root].filter(s=>!ray.forwardOnly||s>=0).map(s=>offset(origin,d,s));
   if(!hits.length)return null;
   if(previous){const prior=resolveSpatialConstraint(type,shape,points,previous)?.xyz;if(prior)hits.sort((a,b)=>Math.hypot(...sub(a,prior))-Math.hypot(...sub(b,prior)));}
   xyz=hits[0];
  }else{if(strictHit||ray.forwardOnly&&t<0)return null;xyz=closest;}
 }else if(planes.has(type)||circles.has(type)){
  const den=dot(d,shape.normal);if(Math.abs(den)<=1e-10)return null;
  const t=dot(sub(planes.has(type)?shape.origin:shape.center,origin),shape.normal)/den;
  if(ray.forwardOnly&&t<0)return null;
  xyz=offset(origin,d,t);
 }else return null;
 if(ray.forwardOnly&&dot(sub(xyz,origin),d)<0)return null;
 return spatialConstraintParameters(type,shape,points,xyz);
}

// Spherical editing keeps the stored Cartesian unit direction canonical.
export function sphereConstraintAngles(p){
 return [Math.atan2(p[1],p[0]),Math.atan2(p[2],Math.hypot(p[0],p[1]))];
}
export function sphereConstraintDirection(azimuth,elevation){
 if(!Number.isFinite(azimuth)||!Number.isFinite(elevation)||Math.abs(elevation)>Math.PI/2)return null;
 const c=Math.cos(elevation);return [c*Math.cos(azimuth),c*Math.sin(azimuth),Math.sin(elevation)];
}
