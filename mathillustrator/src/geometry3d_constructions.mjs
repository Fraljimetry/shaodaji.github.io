import {spatialSolid,spatialSolidArity,curvedSolidPaths} from './geometry3d_solids.mjs?cut=round653';
// Pure spatial construction kernels and world-space outlines.
export function safeCoord3D(p){
 return Array.isArray(p)&&p.length===3&&[0,1,2].every(i=>Number.isFinite(p[i])&&Math.abs(p[i])<1e9);
}
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const scale=(a,s)=>a.map(v=>v*s);
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
const norm=a=>Math.hypot(...a);
const EPS=1e-10;
function frame(a,b,c){
 const u=sub(b,a),v=sub(c,a),size=Math.max(norm(u),norm(v));
 if(!size)return null;
 const x=scale(u,1/size),y=scale(v,1/size),w=cross(x,y),h=norm(w);
 if(h<=EPS)return null;
 return {origin:[...a],normal:scale(w,1/h),x,y,w,size};
}
export function resolveSpatialConstruction(type,points){
 if(!Array.isArray(points)||!points.every(safeCoord3D))return null;
 if(Object.hasOwn(spatialSolidArity,type))return spatialSolid(type,points);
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
  // Find a noncollinear triple even when the first three vertices are collinear.
  let f=null;
  for(let i=1;i<n-1&&!f;i++)for(let j=i+1;j<n&&!f;j++)f=frame(a,points[i],points[j]);
  if(!f)return null;
  const extent=Math.max(...points.map(p=>norm(sub(p,a))));
  if(points.some(p=>Math.abs(dot(sub(p,a),f.normal))>EPS*extent))return null;
  if(points.some((p,i)=>points.slice(0,i).some(q=>norm(sub(p,q))<=EPS*extent)))return null;
  // Reject crossings and overlapping nonadjacent edges in a local plane frame.
  const e=scale(f.x,1/norm(f.x)),g=cross(f.normal,e);
  const xy=points.map(p=>{const d=scale(sub(p,a),1/extent);return [dot(d,e),dot(d,g)];});
  const orient=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
  const on=(p,q,r)=>Math.abs(orient(p,q,r))<=EPS&&[0,1].every(k=>r[k]>=Math.min(p[k],q[k])-EPS&&r[k]<=Math.max(p[k],q[k])+EPS);
  const intersects=(p,q,r,s)=>{const A=orient(p,q,r),B=orient(p,q,s),C=orient(r,s,p),D=orient(r,s,q);return ((A>EPS&&B< -EPS||A< -EPS&&B>EPS)&&(C>EPS&&D< -EPS||C< -EPS&&D>EPS))||on(p,q,r)||on(p,q,s)||on(r,s,p)||on(r,s,q);};
  for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){
   if(i===0&&j===n-1)continue;
   if(intersects(xy[i],xy[(i+1)%n],xy[j],xy[(j+1)%n]))return null;
  }
  const area2=xy.reduce((s,p,i)=>{const q=xy[(i+1)%n];return s+p[0]*q[1]-p[1]*q[0];},0);
  if(Math.abs(area2)<=EPS)return null;
  return {vertices:points.map(p=>[...p]),normal:scale(f.normal,Math.sign(area2)),area:Math.abs(area2)*extent**2/2};
 }
 const f=frame(a,b,c);if(!f)return null;
 if(type==='plane')return {origin:f.origin,normal:f.normal};
 if(type==='triangle')return {vertices:points.map(p=>[...p]),normal:f.normal,area:norm(f.w)*f.size**2/2};
 const {x,y,w,size}=f;
 const offset=scale(add(scale(cross(y,w),dot(x,x)),scale(cross(w,x),dot(y,y))),size/(2*dot(w,w)));
 const center=add(a,offset),radius=norm(offset);
 return center.every(Number.isFinite)&&Number.isFinite(radius)?{center,normal:f.normal,radius}:null;
}

// Each returned path is a finite polyline in world space. The plane is
// represented by its exact intersection with the current bounding box.
export function spatialConstructionPaths(type,shape,bounds,camera){
 if(!shape)return [];
 if(type==='cylinder'||type==='cone')return curvedSolidPaths(type,shape,camera);
 if(Object.hasOwn(spatialSolidArity,type))return shape.edges.map(edge=>edge.map(i=>shape.vertices[i]));
 if(type==='triangle'||type==='polygon'||type==='crossSection')return [[...shape.vertices,shape.vertices[0]]];
 const basis=n=>{const axis=Math.abs(n[0])<.8?[1,0,0]:[0,1,0],u=cross(n,axis),e=scale(u,1/norm(u));return [e,cross(n,e)];};
 const ring=(center,radius,n)=>{const [u,v]=basis(n);return Array.from({length:65},(_,i)=>{const t=2*Math.PI*(i%64)/64;return add(center,scale(add(scale(u,Math.cos(t)),scale(v,Math.sin(t))),radius));});};
 if(['circle','planeSphereCircle','sphereSphereCircle'].includes(type))return [ring(shape.center,shape.radius,shape.normal)];
 if(type==='sphere'||type==='circumsphere'){
  // The tangent locus is a great circle for parallel rays, and a small
  // circle for a finite eye. Compute in world space before axis scaling.
  if(!camera)return [[1,0,0],[0,1,0],[0,0,1]].map(n=>ring(shape.center,shape.radius,n));
  const axis=camera.perspectiveMode?sub(camera.eye,shape.center):camera.viewAxis;
  const distance=norm(axis);if(!distance||!Number.isFinite(distance))return [];
  const n=scale(axis,1/distance);
  if(!camera.perspectiveMode)return [ring(shape.center,shape.radius,n)];
  const ratio=shape.radius/distance;if(ratio>=1)return [];
  return [ring(add(shape.center,scale(n,shape.radius*ratio)),shape.radius*Math.sqrt((1-ratio)*(1+ratio)),n)];
 }
 if(!['plane','parallelPlane','perpendicularPlane','tangentPlane','bisectorPlane'].includes(type)||!bounds)return [];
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
 const [u,v,w]=edges.map(e=>scale(e,1/size));
 const vw=cross(v,w),wu=cross(w,u),uv=cross(u,v),det=dot(u,vw);
 if(Math.abs(det)<=EPS)return null;
 const offset=scale(add(add(scale(vw,dot(u,u)),scale(wu,dot(v,v))),scale(uv,dot(w,w))),size/(2*det));
 const center=add(a,offset),radius=norm(offset);
 return safeCoord3D(center)&&Number.isFinite(radius)&&radius>0?{center,radius}:null;
}
