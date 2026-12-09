// Pure Euclidean relation kernels; no document or camera state.
import {safeCoord3D} from './geometry3d_constructions.mjs?cut=round595';
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
const at=(a,d,t)=>a.map((v,i)=>v+d[i]*t);
const norm=a=>Math.hypot(...a);
const unit=a=>{const n=norm(a);return n>0&&Number.isFinite(n)?a.map(v=>v/n):null;};
const EPS=1e-10;
const point=p=>safeCoord3D(p)?{xyz:p}:null;
const lineValid=l=>safeCoord3D(l?.a)&&safeCoord3D(l?.d)&&Math.abs(norm(l.d)-1)<EPS;
const planeValid=p=>safeCoord3D(p?.origin)&&safeCoord3D(p?.normal)&&Math.abs(norm(p.normal)-1)<EPS;
const inDomain=(l,t,tol)=>l.domain==='infinite'||(t>=-tol&&(l.domain==='ray'||l.domain==='segment'&&t<=l.length+tol));
const tolerance=(...vectors)=>EPS*Math.max(1,...vectors.map(norm));
// Projection onto the supporting line (not clamped to finite endpoints).
export function spatialProjection(pointXYZ,parent,type){
 if(!safeCoord3D(pointXYZ))return null;
 if(type==='line'&&lineValid(parent))return point(at(parent.a,parent.d,dot(sub(pointXYZ,parent.a),parent.d)));
 if(type==='plane'&&planeValid(parent))return point(at(pointXYZ,parent.normal,-dot(sub(pointXYZ,parent.origin),parent.normal)));
 return null;
}
// In space a perpendicular through a point ON a line is not unique.
export function spatialRelatedLine(p,parent,kind){
 if(!safeCoord3D(p))return null;
 let d;
 if(kind==='parallelLine'&&lineValid(parent))d=parent.d;
 if(kind==='normalPlane'&&planeValid(parent))d=parent.normal;
 if(kind==='perpendicularLine'&&lineValid(parent)){
  const foot=spatialProjection(p,parent,'line')?.xyz;
  if(!foot)return null;
  const delta=sub(foot,p);if(norm(delta)<=tolerance(sub(p,parent.a)))return null;
  d=unit(delta);
 }
 if(!d)return null;
 return {a:[...p],d:[...d],domain:'infinite'};
}
// Unique intersections only; coincident lines and contained lines return null.
export function spatialLineIntersection(a,b){
 if(!lineValid(a)||!lineValid(b))return null;
 const w=sub(b.a,a.a),n=cross(a.d,b.d),den=dot(n,n);
 if(den<=EPS**2)return null;
 const t=dot(cross(w,b.d),n)/den,s=dot(cross(w,a.d),n)/den;
 const p=at(a.a,a.d,t),q=at(b.a,b.d,s),tol=tolerance(w);
 if(norm(sub(p,q))>tol||!inDomain(a,t,tol)||!inDomain(b,s,tol))return null;
 return point(p.map((v,i)=>v+(q[i]-v)/2));
}
export function spatialLinePlaneIntersection(line,plane){
 if(!lineValid(line)||!planeValid(plane))return null;
 const den=dot(line.d,plane.normal);if(Math.abs(den)<=EPS)return null;
 const w=sub(plane.origin,line.a),t=dot(w,plane.normal)/den;
 return inDomain(line,t,tolerance(w))?point(at(line.a,line.d,t)):null;
}
export function spatialPlaneIntersection(a,b){
 if(!planeValid(a)||!planeValid(b))return null;
 const n=cross(a.normal,b.normal),den=dot(n,n);if(den<=EPS**2)return null;
 const delta=dot(sub(b.origin,a.origin),b.normal);
 const origin=at(a.origin,cross(n,a.normal),delta/den);
 return safeCoord3D(origin)?{a:origin,d:unit(n),domain:'infinite'}:null;
}

// Finite intersections ordered by the signed parameter of the first line.
// Empty arrays mean no isolated points; coincident curves are not enumerated.
const sphereValid=s=>safeCoord3D(s?.center)&&Number.isFinite(s.radius)&&s.radius>0;
const circleValid=c=>sphereValid(c)&&planeValid({origin:c.center,normal:c.normal});
export function spatialLineSphereIntersections(line,sphere){
 if(!lineValid(line)||!sphereValid(sphere))return [];
 const w=sub(sphere.center,line.a),t=dot(w,line.d),offset=sub(w,line.d.map(v=>v*t));
 const distance=norm(offset),r=sphere.radius,tol=EPS*r;
 if(distance>r+tol)return [];
 const h=Math.abs(distance-r)<=tol?0:Math.sqrt((r-distance)*(r+distance));
 return (h===0?[t]:[t-h,t+h]).filter(v=>inDomain(line,v,tol)).map(v=>point(at(line.a,line.d,v))).filter(Boolean);
}
export function spatialLineCircleIntersections(line,circle){
 if(!lineValid(line)||!circleValid(circle))return [];
 const plane={origin:circle.center,normal:circle.normal},tol=EPS*circle.radius;
 if(Math.abs(dot(line.d,circle.normal))<=EPS){
  return Math.abs(dot(sub(line.a,circle.center),circle.normal))<=tol?spatialLineSphereIntersections(line,circle):[];
 }
 const p=spatialLinePlaneIntersection(line,plane);
 return p&&Math.abs(norm(sub(p.xyz,circle.center))-circle.radius)<=tol?[p]:[];
}
// A section is explicitly tagged: empty, point, circle or coincident.
function sphereSection(sphere,normal,distance){
 const r=sphere.radius,d=Math.abs(distance),tol=EPS*r;
 if(d>r+tol)return {kind:'empty'};
 const center=at(sphere.center,normal,distance);
 if(!safeCoord3D(center))return {kind:'empty'};
 if(Math.abs(d-r)<=tol)return {kind:'point',xyz:center};
 return {kind:'circle',center,normal:[...normal],radius:Math.sqrt((r-d)*(r+d))};
}
export function spatialPlaneSphereIntersection(plane,sphere){
 if(!planeValid(plane)||!sphereValid(sphere))return {kind:'empty'};
 return sphereSection(sphere,plane.normal,dot(sub(plane.origin,sphere.center),plane.normal));
}
export function spatialSphereIntersection(a,b){
 if(!sphereValid(a)||!sphereValid(b))return {kind:'empty'};
 const w=sub(b.center,a.center),d=norm(w),tol=EPS*Math.max(a.radius,b.radius);
 if(d===0)return {kind:a.radius===b.radius?'coincident':'empty'};
 if(d>a.radius+b.radius+tol||d<Math.abs(a.radius-b.radius)-tol)return {kind:'empty'};
 const n=unit(w),offset=(d+(a.radius-b.radius)*(a.radius+b.radius)/d)/2;
 return sphereSection(a,n,offset);
}

// Branches are assigned on the supporting line before clipping its domain.
// At tangency both branches meet; a transverse circle has only branch zero.
export function spatialCurvedIntersectionPoint(line,shape,type,branch){
 if(!lineValid(line)||![0,1].includes(branch))return null;
 const infinite={...line,domain:'infinite'};
 const transverse=type==='circle'&&circleValid(shape)&&Math.abs(dot(line.d,shape.normal))>EPS;
 const roots=type==='sphere'?spatialLineSphereIntersections(infinite,shape):type==='circle'?spatialLineCircleIntersections(infinite,shape):[];
 const p=roots.length===1?(transverse&&branch===1?null:roots[0]):roots[branch];
 if(!p)return null;
 return inDomain(line,dot(sub(p.xyz,line.a),line.d),EPS*shape.radius)?p:null;
}
