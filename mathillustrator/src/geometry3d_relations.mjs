import {sub,dot,cross,norm} from './spatial_vector.mjs?cut=round18497050877321458283297104793';
// Pure Euclidean relation kernels; no document or camera state.
import {safeCoord3D} from './geometry3d_constructions.mjs?cut=round18497050877321458283297104793';
const at=(a,d,t)=>a.map((v,i)=>v+d[i]*t);
const unit=a=>{const n=norm(a);return n>0&&Number.isFinite(n)?a.map(v=>v/n):null;};
const EPS=1e-10;
const point=p=>safeCoord3D(p)?{xyz:p}:null;
const lineValid=l=>safeCoord3D(l?.a)&&safeCoord3D(l?.d)&&Math.abs(norm(l.d)-1)<EPS;
const planeValid=p=>safeCoord3D(p?.origin)&&safeCoord3D(p?.normal)&&Math.abs(norm(p.normal)-1)<EPS;
const roundoff=(...values)=>16*Number.EPSILON*Math.max(...values.map(Math.abs));
// Finite-domain tolerance follows the parameter, not unrelated scene extents.
const inDomain=(l,t)=>l.domain==='infinite'||(t>=-roundoff(t)&&(l.domain==='ray'||l.domain==='segment'&&t<=l.length+roundoff(t,l.length)));
// Bound cancellation by the terms of each operation, not scene extent.
const dotError=(a,b)=>roundoff(a.reduce((sum,v,i)=>sum+Math.abs(v*b[i]),0));
const zeroDot=(a,b)=>Math.abs(dot(a,b))<=dotError(a,b);
const zeroCross=(a,b)=>cross(a,b).every((v,i)=>{const j=(i+1)%3,k=(i+2)%3;return Math.abs(v)<=roundoff(Math.abs(a[j]*b[k])+Math.abs(a[k]*b[j]));});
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
  const w=sub(p,parent.a);if(zeroCross(parent.d,w))return null;
  d=unit(cross(parent.d,cross(parent.d,w)));
 }
 if(!d)return null;
 return {a:[...p],d:[...d],domain:'infinite'};
}
// Unique intersections only; coincident lines and contained lines return null.
export function spatialLineIntersection(a,b){
 if(!lineValid(a)||!lineValid(b))return null;
 const w=sub(b.a,a.a),n=cross(a.d,b.d),den=norm(n);
 if(zeroCross(a.d,b.d)||den===0)return null;
 // Coplanarity must not depend on the distance to a candidate intersection.
 // Include cancellation in the cross product as well as the final dot.
 const normal=unit(n),wScale=Math.max(...w.map(Math.abs));
 const scaledW=wScale===0?w:w.map(v=>v/wScale);
 const coplanarError=roundoff(scaledW.reduce((sum,v,i)=>{const j=(i+1)%3,k=(i+2)%3;return sum+Math.abs(v)*(Math.abs(a.d[j]*b.d[k])/den+Math.abs(a.d[k]*b.d[j])/den);},0));
 if(Math.abs(dot(scaledW,normal))>coplanarError)return null;
 const t=dot(cross(w,b.d),normal)/den,s=dot(cross(w,a.d),normal)/den;
 const p=at(a.a,a.d,t),q=at(b.a,b.d,s),tol=roundoff(norm(w),Math.abs(t),Math.abs(s));
 if(norm(sub(p,q))>tol||!inDomain(a,t)||!inDomain(b,s))return null;
 return point(p.map((v,i)=>v+(q[i]-v)/2));
}
export function spatialLinePlaneIntersection(line,plane){
 if(!lineValid(line)||!planeValid(plane))return null;
 const den=dot(line.d,plane.normal);if(zeroDot(line.d,plane.normal))return null;
 const w=sub(plane.origin,line.a),t=dot(w,plane.normal)/den;
 return inDomain(line,t)?point(at(line.a,line.d,t)):null;
}
export function spatialPlaneIntersection(a,b){
 if(!planeValid(a)||!planeValid(b))return null;
 const n=cross(a.normal,b.normal),den=norm(n);if(zeroCross(a.normal,b.normal)||den===0)return null;
 const delta=dot(sub(b.origin,a.origin),b.normal);
 const origin=at(a.origin,cross(unit(n),a.normal),delta/den);
 return safeCoord3D(origin)?{a:origin,d:unit(n),domain:'infinite'}:null;
}

// Finite intersections ordered by the signed parameter of the first line.
// Empty arrays mean no isolated points; coincident curves are not enumerated.
const sectionHeight=(r,d)=>Number.isFinite(r+d)?Math.sqrt(r-d)*Math.sqrt(r+d):Math.sqrt(r-d)*Math.sqrt(r)*Math.sqrt(1+d/r);
const radicalOffset=(d,a,b)=>{const x=((a-b)/d)*(a+b),sum=d+x;return Number.isFinite(sum)?sum/2:d/2+((a-b)/d)*(a/2+b/2);};
const sphereValid=s=>safeCoord3D(s?.center)&&Number.isFinite(s.radius)&&s.radius>0;
const circleValid=c=>sphereValid(c)&&planeValid({origin:c.center,normal:c.normal});
export function spatialLineSphereIntersections(line,sphere){
 if(!lineValid(line)||!sphereValid(sphere))return [];
 const w=sub(sphere.center,line.a),t=dot(w,line.d),offset=sub(w,line.d.map(v=>v*t));
 const distance=norm(offset),r=sphere.radius,tol=roundoff(r,distance);
 if(distance>r+tol)return [];
 const h=distance===0?r:Math.abs(distance-r)<=tol?0:sectionHeight(r,distance);
 return (h===0?[t]:[t-h,t+h]).filter(v=>inDomain(line,v)).map(v=>point(at(line.a,line.d,v))).filter(Boolean);
}
export function spatialLineCircleIntersections(line,circle){
 if(!lineValid(line)||!circleValid(circle))return [];
 const plane={origin:circle.center,normal:circle.normal};
 if(zeroDot(line.d,circle.normal)){
  return zeroDot(sub(line.a,circle.center),circle.normal)?spatialLineSphereIntersections(line,circle):[];
 }
 const p=spatialLinePlaneIntersection(line,plane);
 const r=p&&norm(sub(p.xyz,circle.center));
 return p&&Math.abs(r-circle.radius)<=roundoff(r,circle.radius)?[p]:[];
}
// A section is explicitly tagged: empty, point, circle or coincident.
function sphereSection(sphere,normal,distance){
 const r=sphere.radius,d=Math.abs(distance),tol=roundoff(r,d);
 if(d>r+tol)return {kind:'empty'};
 const center=at(sphere.center,normal,distance);
 if(!safeCoord3D(center))return {kind:'empty'};
 if(Math.abs(d-r)<=tol)return {kind:'point',xyz:center};
 return {kind:'circle',center,normal:[...normal],radius:d===0?r:sectionHeight(r,d)};
}
export function spatialPlaneSphereIntersection(plane,sphere){
 if(!planeValid(plane)||!sphereValid(sphere))return {kind:'empty'};
 return sphereSection(sphere,plane.normal,dot(sub(plane.origin,sphere.center),plane.normal));
}
export function spatialSphereIntersection(a,b){
 if(!sphereValid(a)||!sphereValid(b))return {kind:'empty'};
 const w=sub(b.center,a.center),d=norm(w),tol=roundoff(a.radius,b.radius,d);
 if(d===0)return {kind:a.radius===b.radius?'coincident':'empty'};
 if(d>a.radius+b.radius+tol||d<Math.abs(a.radius-b.radius)-tol)return {kind:'empty'};
 const n=unit(w),offset=radicalOffset(d,a.radius,b.radius);
 return sphereSection(a,n,offset);
}

// Branches are assigned on the supporting line before clipping its domain.
// At tangency both branches meet; a transverse circle has only branch zero.
export function spatialCurvedIntersectionPoint(line,shape,type,branch){
 if(!lineValid(line)||![0,1].includes(branch))return null;
 const infinite={...line,domain:'infinite'};
 const transverse=type==='circle'&&circleValid(shape)&&!zeroDot(line.d,shape.normal);
 const roots=type==='sphere'?spatialLineSphereIntersections(infinite,shape):type==='circle'?spatialLineCircleIntersections(infinite,shape):[];
 const p=roots.length===1?(transverse&&branch===1?null:roots[0]):roots[branch];
 if(!p)return null;
 return inDomain(line,dot(sub(p.xyz,line.a),line.d))?p:null;
}

// Internal angle bisector; a straight angle has no unique spatial bisector.
export function spatialAngleBisector(a,b,c){
 if(![a,b,c].every(safeCoord3D))return null;
 const u=unit(sub(a,b)),v=unit(sub(c,b));if(!u||!v)return null;
 let d;
 if(dot(u,v)<0){
  if(zeroCross(u,v))return null;
  // Equivalent to u+v, but avoids subtracting nearly equal unit vectors.
  d=unit(cross(unit(cross(u,v)),sub(u,v)));
 }else d=unit(u.map((x,i)=>x+v[i]));
 return d?{a:[...b],d,domain:'infinite'}:null;
}
export function spatialRelatedPlane(p,parent,kind){
 if(!safeCoord3D(p))return null;
 let normal;
 if(kind==='parallelPlane'&&planeValid(parent))normal=parent.normal;
 if(kind==='perpendicularPlane'&&lineValid(parent))normal=parent.d;
 if(kind==='tangentPlane'&&sphereValid(parent)){
  const delta=sub(p,parent.center);
  const r=norm(delta);if(Math.abs(r-parent.radius)>roundoff(r,parent.radius))return null;
  normal=unit(delta);
 }
 return normal?{origin:[...p],normal:[...normal]}:null;
}
export function spatialBisectorPlane(a,b){
 if(![a,b].every(safeCoord3D))return null;
 const normal=unit(sub(b,a));
 return normal?{origin:at(a,sub(b,a),.5),normal}:null;
}
// For coplanar circles use their radical line; otherwise intersect their planes.
export function spatialCircleIntersections(a,b){
 if(!circleValid(a)||!circleValid(b))return [];
 const w=sub(b.center,a.center);
 const pa={origin:a.center,normal:a.normal},pb={origin:b.center,normal:b.normal};
 let line=spatialPlaneIntersection(pa,pb);
 if(!line){
  if(!zeroCross(a.normal,b.normal)||!zeroDot(w,a.normal))return [];
  const planar=at(w,a.normal,-dot(w,a.normal)),d=norm(planar);
  if(d===0)return [];
  const n=unit(planar),offset=radicalOffset(d,a.radius,b.radius);
  line={a:at(a.center,n,offset),d:unit(cross(a.normal,n)),domain:'infinite'};
 }
 return spatialLineCircleIntersections(line,a).filter(p=>{const w=sub(p.xyz,b.center),r=norm(w);return Math.abs(dot(w,b.normal))<=roundoff(r,b.radius)&&Math.abs(r-b.radius)<=roundoff(r,b.radius);});
}

// A unique transverse intersection is not a coalesced pair of branches.
export function spatialCircleIntersectionPoint(a,b,branch){
 if(![0,1].includes(branch))return null;
 const roots=spatialCircleIntersections(a,b);
 return roots[branch]??(branch===1&&roots.length===1&&zeroCross(a.normal,b.normal)?roots[0]:null);
}
