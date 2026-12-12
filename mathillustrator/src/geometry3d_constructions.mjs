import {sub,add,dot,cross,norm} from './spatial_vector.mjs?cut=round1144';
import {spatialSolid,spatialSolidArity,curvedSolidPaths} from './geometry3d_solids.mjs?cut=round1144';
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
 const ring=(center,radius,n)=>{
  const [u,v]=basis(n),at=t=>add(center,scale(add(scale(u,Math.cos(t)),scale(v,Math.sin(t))),radius));
  const first=at(0),path=[first],step=2*Math.PI/64;
  // Preserve the base ring without a camera. Refine visible projected arcs
  // by screen-space chord error, with a bounded cost near the clipping plane.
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
  for(let i=0;i<64;i++)refine(i*step,path.at(-1),(i+1)*step,i===63?first:at((i+1)*step),0);
  return path;
 };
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
