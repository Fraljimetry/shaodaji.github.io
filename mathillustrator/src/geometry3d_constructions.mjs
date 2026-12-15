import {bezierSegments} from './bezier_closure.mjs?cut=round71059057401118319315072415390';
import {sub,add,dot,cross,norm} from './spatial_vector.mjs?cut=round71059057401118319315072415390';
import {spatialSolid,spatialSolidArity,curvedSolidPaths} from './geometry3d_solids.mjs?cut=round71059057401118319315072415390';
// Pure spatial construction kernels and world-space outlines.
export function safeCoord3D(p){
 return Array.isArray(p)&&p.length===3&&[0,1,2].every(i=>Number.isFinite(p[i])&&Math.abs(p[i])<1e9);
}
const scale=(a,s)=>a.map(v=>v*s);
// Direct division avoids overflow of reciprocal scales for subnormal lengths.
const divide=(a,s)=>a.map(v=>v/s);
function frame(a,b,c){
 const u=sub(b,a),v=sub(c,a),size=Math.max(norm(u),norm(v));
 if(!size)return null;
 const x=divide(u,size),y=divide(v,size),w=cross(x,y),h=norm(w);
 if(!w.some((v,i)=>Math.abs(v)>32*Number.EPSILON*(Math.abs(x[(i+1)%3]*y[(i+2)%3])+Math.abs(x[(i+2)%3]*y[(i+1)%3]))))return null;
 return {origin:[...a],normal:divide(w,h),x,y,w,size};
}
export function resolveSpatialConstruction(type,points,kind){
 if(!Array.isArray(points)||!points.every(safeCoord3D))return null;
 if(['circularArc','ellipse','parabola','hyperbola'].includes(type))return spatialConic(type,points);
 if(['polyline','bezier','spline','closedSpline'].includes(type)){
  const n=points.length,min=type==='polyline'?2:type==='bezier'?4:3;
  if(n<min||n>128||type==='bezier'&&n!==4||!points.some(p=>p.some((v,i)=>v!==points[0][i])))return null;
  return {definingPoints:points.map(p=>[...p])};
 }
 if(Object.hasOwn(spatialSolidArity,type))return spatialSolid(type,points,kind);
 const n=points.length;
 if(type==='sphere'){
  if(n!==2)return null;
  const radius=norm(sub(points[1],points[0]));
  return radius?{center:[...points[0]],radius}:null;
 }
 if(type==='polygon'?n<3:n!==3)return null;
 if(!['triangle','polygon','plane','circle'].includes(type))return null;
 const [a,b,c]=points;
 if(type==='polygon'){
  // Use a well-separated defining triple and a dominant coordinate projection.
  // Projecting onto coordinate axes avoids introducing additional rotation error.
  const extent=Math.max(...points.map(p=>norm(sub(p,a))));if(!extent)return null;
  let i=1,j=-1,best=0;
  for(let k=2;k<n;k++)if(norm(sub(points[k],a))>norm(sub(points[i],a)))i=k;
  const u=divide(sub(points[i],a),extent);
  for(let k=1;k<n;k++){const h=norm(cross(u,divide(sub(points[k],a),extent)));if(h>best){best=h;j=k;}}
  const f=j<0?null:frame(a,points[i],points[j]);if(!f)return null;
  const magnitude=Math.max(extent,...points.flatMap(p=>p.map(Math.abs)));
  if(points.some((p,k)=>k!==0&&k!==i&&k!==j&&Math.abs(dot(sub(p,a),f.normal))>32*Number.EPSILON*magnitude))return null;
  if(points.some((p,k)=>points.slice(0,k).some(q=>p.every((x,l)=>x===q[l]))))return null;
  const axis=f.normal.map(Math.abs).indexOf(Math.max(...f.normal.map(Math.abs)));
  const xy=points.map(p=>{const d=divide(sub(p,a),extent);return [d[(axis+1)%3],d[(axis+2)%3]];});
  const orient=(p,q,r)=>{const x=(q[0]-p[0])*(r[1]-p[1]),y=(q[1]-p[1])*(r[0]-p[0]);return Math.abs(x-y)<=32*Number.EPSILON*(Math.abs(x)+Math.abs(y))?0:Math.sign(x-y);};
  const on=(p,q,r)=>orient(p,q,r)===0&&[0,1].every(k=>r[k]>=Math.min(p[k],q[k])&&r[k]<=Math.max(p[k],q[k]));
  const intersects=(p,q,r,s)=>orient(p,q,r)*orient(p,q,s)<0&&orient(r,s,p)*orient(r,s,q)<0||on(p,q,r)||on(p,q,s)||on(r,s,p)||on(r,s,q);
  for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){
   if(i===0&&j===n-1)continue;
   if(intersects(xy[i],xy[(i+1)%n],xy[j],xy[(j+1)%n]))return null;
  }
  let area2=0,error=0;
  for(let k=0;k<n;k++){const p=xy[k],q=xy[(k+1)%n],x=p[0]*q[1],y=p[1]*q[0];area2+=x-y;error+=Math.abs(x)+Math.abs(y);}
  if(Math.abs(area2)<=32*Number.EPSILON*error)return null;
  return {vertices:points.map(p=>[...p]),normal:scale(f.normal,Math.sign(area2*f.normal[axis])),area:Math.abs(area2)*extent**2/(2*Math.abs(f.normal[axis]))};
 }
 const f=frame(a,b,c);if(!f)return null;
 if(type==='plane')return {origin:f.origin,normal:f.normal};
 if(type==='triangle')return {vertices:points.map(p=>[...p]),normal:f.normal,area:norm(f.w)*f.size**2/2};
 const {x,y,w,size}=f;
 const offset=scale(divide(add(scale(cross(y,w),dot(x,x)),scale(cross(w,x),dot(y,y))),2*dot(w,w)),size);
 const center=add(a,offset),radius=norm(offset);
 return center.every(Number.isFinite)&&Number.isFinite(radius)?{center,normal:f.normal,radius}:null;
}

// Three-point arc passes through the middle point; ellipse uses a center,
// first semiaxis endpoint and the perpendicular component of a third point.
export function spatialConic(type,points){
 if(points.length!==3||!points.every(safeCoord3D))return null;
 const [a,b,c]=points,f=frame(a,b,c);if(!f)return null;
 if(type==='ellipse'){
  const u=sub(b,a),e=divide(u,norm(u)),v=scale(cross(f.normal,e),dot(sub(c,a),cross(f.normal,e)));
  if(!norm(v))return null;
  return {center:[...a],u,v,normal:f.normal,definingPoints:points};
 }
 if(type==='parabola'){
  const d=sub(c,b),side=divide(d,norm(d)),foot=add(b,scale(side,dot(sub(a,b),side))),delta=sub(a,foot),distance=norm(delta);
  if(!(distance>0))return null;
  return {center:add(foot,scale(delta,.5)),u:divide(delta,distance),v:side,p:distance/2,normal:f.normal,definingPoints:points};
 }
 if(type==='hyperbola'){
  const center=a.map((x,i)=>x/2+b[i]/2),c0=norm(sub(b,a))/2,major=Math.abs(norm(sub(c,a))-norm(sub(c,b)))/2;
  if(!(major>0&&c0-major>64*Number.EPSILON*c0))return null;
  const axis=divide(sub(b,a),2*c0),minor=c0*Math.sqrt((1-major/c0)*(1+major/c0));
  return {center,u:scale(axis,major*(dot(sub(c,center),axis)>=0?1:-1)),v:scale(cross(f.normal,axis),minor),normal:f.normal,definingPoints:points};
 }
 if(type!=='circularArc')return null;
 const circle=resolveSpatialConstruction('circle',points);if(!circle||!circle.radius)return null;
 const u=sub(a,circle.center),v=cross(circle.normal,u),tau=2*Math.PI;
 const angle=p=>{const d=divide(sub(p,circle.center),circle.radius);return (Math.atan2(dot(d,divide(v,circle.radius)),dot(d,divide(u,circle.radius)))+tau)%tau;};
 const middle=angle(b),end=angle(c),sweep=middle<end?end:end-tau;
 return sweep?{...circle,u,v,sweep,definingPoints:points}:null;
}

// Center/rim/plane point or diameter endpoints/plane point.
export function spatialOrientedCircle(points,kind){
 if(!Array.isArray(points)||points.length!==3||!points.every(safeCoord3D)||!['center','diameter'].includes(kind))return null;
 const [a,b,c]=points,f=frame(a,b,c);if(!f)return null;
 const center=kind==='center'?[...a]:a.map((v,i)=>v/2+b[i]/2),radius=norm(sub(b,a))/(kind==='center'?1:2);
 return Number.isFinite(radius)&&radius>0?{center,radius,normal:f.normal}:null;
}

// Three dependent operands; retain resolved vertices for downstream solids/transforms.
export function spatialQuadrilateral(points,kind){
 if(!Array.isArray(points)||points.length!==3||!points.every(safeCoord3D)||!['rectangle','parallelogram'].includes(kind))return null;
 const [a,b,c]=points,f=frame(a,b,c);if(!f)return null;
 const u=sub(b,a),e=divide(u,norm(u));
 const v=kind==='rectangle'?scale(cross(f.normal,e),dot(sub(c,a),cross(f.normal,e))):sub(c,b);
 const vertices=[a,b,add(b,v),add(a,v)];
 const shape=resolveSpatialConstruction('polygon',vertices);
 return shape?{...shape,definingPoints:shape.vertices}:null;
}
// Center, first vertex, and a point determining the oriented plane.
export function spatialRegularPolygon(points,sides){
 if(!Array.isArray(points)||points.length!==3||!points.every(safeCoord3D)||!Number.isInteger(sides)||sides<3||sides>100)return null;
 const [a,b,c]=points,f=frame(a,b,c);if(!f)return null;
 const u=sub(b,a),v=cross(f.normal,u);
 const vertices=Array.from({length:sides},(_,i)=>{const t=2*Math.PI*i/sides;return i===0?[...b]:add(a,add(scale(u,Math.cos(t)),scale(v,Math.sin(t))));});
 if(!vertices.every(safeCoord3D))return null;
 return {vertices,normal:f.normal,area:sides*norm(u)**2*Math.sin(2*Math.PI/sides)/2,definingPoints:vertices};
}
export const SPATIAL_CENTER_KINDS=Object.freeze(['centroid','circumcenter','incenter','orthocenter','excenterA','excenterB','excenterC']);
export function spatialTriangleCenter(points,kind){
 if(!Array.isArray(points)||points.length!==3||!points.every(safeCoord3D)||!SPATIAL_CENTER_KINDS.includes(kind))return null;
 const [a,b,c]=points,u=sub(b,a),v=sub(c,a);
 let xyz;
 if(kind==='centroid')xyz=add(a,scale(add(u,v),1/3));
 else {
  const circle=resolveSpatialConstruction('circle',points);if(!circle)return null;
  if(kind==='circumcenter')xyz=circle.center;
  else if(kind==='orthocenter')xyz=add(a,sub(add(u,v),scale(sub(circle.center,a),2)));
  else {
   const weights=[norm(sub(b,c)),norm(v),norm(u)],per=weights.reduce((x,y)=>x+y,0);
   if(kind!=='incenter')weights[SPATIAL_CENTER_KINDS.indexOf(kind)-4]*=-1;
   const den=weights.reduce((x,y)=>x+y,0);if(!(Math.abs(den)>1e-12*per))return null;
   xyz=add(a,add(scale(u,weights[1]/den),scale(v,weights[2]/den)));
  }
 }
 return xyz.every(Number.isFinite)?{xyz}:null;
}
// Each returned path is a finite polyline in world space. The plane is
// represented by its exact intersection with the current bounding box.
export function spatialConstructionPaths(type,shape,bounds,camera){
 if(!shape)return [];
 if(type==='cylinder'||type==='cone')return curvedSolidPaths(type,shape,camera);
 if(Object.hasOwn(spatialSolidArity,type))return shape.edges.map(edge=>edge.map(i=>shape.vertices[i]));
 if(type==='triangle'||type==='polygon'||type==='crossSection')return [[...shape.vertices,shape.vertices[0]]];
 const basis=n=>{const axis=Math.abs(n[0])<.8?[1,0,0]:[0,1,0],u=cross(n,axis),e=divide(u,norm(u));return [e,cross(n,e)];};
 const sampled=(at,start,end,segments=64)=>{
  const path=[at(start)];
  const refine=(t0,a,t1,b,depth)=>{
   if(camera&&depth<3){
    const t=(t0+t1)/2,m=at(t),pa=camera.project(a),pb=camera.project(b),pm=camera.project(m);
    let split=false;
    if(pa&&pb&&pm){
     const dx=pb[0]-pa[0],dy=pb[1]-pa[1],d=dx*dx+dy*dy;
     const f=d?Math.max(0,Math.min(1,((pm[0]-pa[0])*dx+(pm[1]-pa[1])*dy)/d)):0;
     split=Math.hypot(pm[0]-pa[0]-f*dx,pm[1]-pa[1]-f*dy)>.35;
    }else split=Boolean(pa||pb||pm);
    if(split){refine(t0,a,t,m,depth+1);refine(t,m,t1,b,depth+1);return;}
   }
   path.push(b);
  };
  for(let i=0;i<segments;i++){const t0=start+(end-start)*i/segments,t1=start+(end-start)*(i+1)/segments;refine(t0,path.at(-1),t1,at(t1),0);}
  return path;
 };
 const ring=(center,radius,n)=>{
  const [u,v]=basis(n),at=t=>add(center,scale(add(scale(u,Math.cos(t)),scale(v,Math.sin(t))),radius));
  const path=sampled(at,0,2*Math.PI);path[path.length-1]=[...path[0]];return path;
 };
 if(['polyline','bezier','spline','closedSpline'].includes(type)){
  const p=shape.definingPoints,n=p.length;
  if(type==='polyline')return [p.map(v=>[...v])];
  const cubic=(a,b,c,d,t)=>a.map((v,i)=>{const u=1-t;return u*u*u*v+3*u*u*t*b[i]+3*u*t*t*c[i]+t*t*t*d[i];});
  if(type==='bezier')return [bezierSegments(p,shape.closed===true).flatMap((segment,i)=>sampled(t=>cubic(...segment,t),0,1,32).slice(i?1:0))];
  const closed=type==='closedSpline',at=i=>p[closed?(i+n)%n:Math.max(0,Math.min(n-1,i))],path=[];
  for(let i=0;i<(closed?n:n-1);i++){
   const a=at(i),d=at(i+1),b=add(a,scale(sub(d,at(i-1)),1/6)),c=sub(d,scale(sub(at(i+2),a),1/6));
   const part=sampled(t=>cubic(a,b,c,d,t),0,1,12);path.push(...(i?part.slice(1):part));
  }
  return [path];
 }
 if(type==='parabola'||type==='hyperbola'){
  // A world-space box bounds the transverse coordinate of any visible point.
  // Derive the parameter interval from that projection, not a fixed conic span.
  let start=-(type==='parabola'?10*shape.p:5),end=-start;
  if(bounds){
   const lo=['x','y','z'].map(k=>bounds[k+'Min']),hi=['x','y','z'].map(k=>bounds[k+'Max']);
   const magnitude=norm(shape.v);
   if(magnitude>0&&lo.concat(hi).every(Number.isFinite)&&lo.every((x,i)=>x<hi[i])){
    const axis=divide(shape.v,magnitude);
    const extremes=[0,1].map(side=>dot(sub(axis.map((x,i)=>(x>=0)===Boolean(side)?hi[i]:lo[i]),shape.center),axis)/magnitude);
    const parameter=x=>type==='parabola'?x:Math.asinh(x);
    [start,end]=extremes.map(parameter);
    if(!Number.isFinite(start)||!Number.isFinite(end)||start>=end)return [];
   }
  }
  const at=t=>type==='parabola'?add(shape.center,add(scale(shape.v,t),scale(shape.u,t*(t/(4*shape.p))))):add(shape.center,add(scale(shape.u,Math.cosh(t)),scale(shape.v,Math.sinh(t))));
  return [sampled(at,start,end,128)].filter(path=>path.every(p=>p.every(Number.isFinite)));
 }
 if(type==='ellipse'||type==='circularArc'){
  const sweep=type==='ellipse'?2*Math.PI:shape.sweep;
  const at=t=>add(shape.center,add(scale(shape.u,Math.cos(t)),scale(shape.v,Math.sin(t))));
  const path=sampled(at,0,sweep,128);
  path[0]=type==='circularArc'?[...shape.definingPoints[0]]:path[0];
  path[path.length-1]=type==='circularArc'?[...shape.definingPoints[2]]:[...path[0]];
  return [path];
 }
 if(['plotSectionCircle','circle','planeSphereCircle','sphereSphereCircle'].includes(type))return [ring(shape.center,shape.radius,shape.normal)];
 if(type==='sphere'||type==='circumsphere'){
  // The tangent locus is a great circle for parallel rays, and a small
  // circle for a finite eye. Compute in world space before axis scaling.
  if(!camera)return [[1,0,0],[0,1,0],[0,0,1]].map(n=>ring(shape.center,shape.radius,n));
  const axis=camera.perspectiveMode?sub(camera.eye,shape.center):camera.viewAxis;
  const distance=norm(axis);if(!distance||!Number.isFinite(distance))return [];
  const n=divide(axis,distance);
  if(!camera.perspectiveMode)return [ring(shape.center,shape.radius,n)];
  const ratio=shape.radius/distance;if(ratio>=1)return [];
  return [ring(add(shape.center,scale(n,shape.radius*ratio)),shape.radius*Math.sqrt((1-ratio)*(1+ratio)),n)];
 }
 if(!['plane','parallelPlane','perpendicularPlane','tangentPlane','bisectorPlane','plotTangentPlane'].includes(type)||!bounds)return [];
 const axes=['x','y','z'],lo=axes.map(a=>bounds[a+'Min']),hi=axes.map(a=>bounds[a+'Max']);
 if(!lo.concat(hi).every(Number.isFinite)||lo.some((v,i)=>v>=hi[i]))return [];
 const extent=norm(sub(hi,lo)),tol=extent*1e-10;
 const corners=Array.from({length:8},(_,i)=>lo.map((v,k)=>i&(1<<k)?hi[k]:v));
 const points=[],addUnique=p=>{if(!points.some(q=>norm(sub(p,q))<=tol))points.push(p);};
 const distance=p=>dot(sub(p,shape.origin),shape.normal);
 for(let i=0;i<8;i++)for(let k=0;k<3;k++)if(!(i&(1<<k))){
  const a=corners[i],b=corners[i|(1<<k)],da=distance(a),db=distance(b);
  if(Math.abs(da)<=tol)addUnique(a);
  if(Math.abs(db)<=tol)addUnique(b);
  if((da< -tol&&db>tol)||(da>tol&&db< -tol))addUnique(add(a,scale(sub(b,a),da/(da-db))));
 }
 if(points.length<3)return [];
 const center=scale(points.reduce(add,[0,0,0]),1/points.length),[u,v]=basis(shape.normal);
 const angle=p=>Math.atan2(dot(sub(p,center),v),dot(sub(p,center),u));
 points.sort((a,b)=>angle(a)-angle(b));return [[...points,points[0]]];
}

// Solve in a translated, scaled frame to avoid squaring absolute coordinates.
export function spatialCircumsphere(points){
 if(!Array.isArray(points)||points.length!==4||!points.every(safeCoord3D))return null;
 const [a,...rest]=points,edges=rest.map(p=>sub(p,a)),size=Math.max(...edges.map(norm));
 if(!size)return null;
 const [u,v,w]=edges.map(e=>divide(e,size));
 const vw=cross(v,w),wu=cross(w,u),uv=cross(u,v),det=dot(u,vw);
 if(Math.abs(det)<=32*Number.EPSILON*(Math.abs(u[0])*(Math.abs(v[1]*w[2])+Math.abs(v[2]*w[1]))+Math.abs(u[1])*(Math.abs(v[2]*w[0])+Math.abs(v[0]*w[2]))+Math.abs(u[2])*(Math.abs(v[0]*w[1])+Math.abs(v[1]*w[0]))))return null;
 const local=divide(add(add(scale(vw,dot(u,u)),scale(wu,dot(v,v))),scale(uv,dot(w,w))),2*det);
 // A nonzero determinant is necessary, not sufficient: reject a computed
 // center that does not solve the three normalized equal-distance equations.
 if([u,v,w].some(e=>{const rhs=dot(e,e),lhs=2*dot(local,e),bound=128*Number.EPSILON*(rhs+2*local.reduce((s,x,i)=>s+Math.abs(x*e[i]),0));return !Number.isFinite(lhs)||Math.abs(lhs-rhs)>bound;}))return null;
 const offset=scale(local,size),center=add(a,offset),radius=norm(offset);
 return safeCoord3D(center)&&Number.isFinite(radius)&&radius>0?{center,radius}:null;
}
