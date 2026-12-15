import {convexPolytope,regularSolid} from './geometry3d_polytope.mjs?cut=round71059057401118319315072415390';
import {sub,add,dot,cross,norm} from './spatial_vector.mjs?cut=round71059057401118319315072415390';
// Finite polyhedra, with explicit point-based construction contracts.
const EPS=1e-10;
const roundoff=32*Number.EPSILON;
const detBound=(u,v,w)=>roundoff*u.reduce((s,x,i)=>s+Math.abs(x)*(Math.abs(v[(i+1)%3]*w[(i+2)%3])+Math.abs(v[(i+2)%3]*w[(i+1)%3])),0);
const crossNonzero=(u,v,w)=>w.some((x,i)=>Math.abs(x)>roundoff*(Math.abs(u[(i+1)%3]*v[(i+2)%3])+Math.abs(u[(i+2)%3]*v[(i+1)%3])));
export const spatialSolidArity=Object.freeze({tetrahedron:4,cuboid:4,prism:4,pyramid:5,cylinder:3,cone:3,polytope:0,regularSolid:3});
export function spatialSolid(type,points,kind){
 if(type==='regularSolid')return regularSolid(points,kind);
 if(type==='polytope')return convexPolytope(points);
 if(!Object.hasOwn(spatialSolidArity,type)||!Array.isArray(points)||points.length!==spatialSolidArity[type]||!points.every(p=>Array.isArray(p)&&p.length===3&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<1e9)))return null;
 if(type==='cylinder'||type==='cone')return curvedSolid(type,points);
 const [a,b,c,d,e]=points,u=sub(b,a),v=sub(c,a),w=sub(d,a);
 const size=Math.max(...points.map(p=>norm(sub(p,a))));if(!size)return null;
 const unit=p=>p.map(x=>x/size),U=unit(u),V=unit(v),W=unit(w);
 const N=cross(U,V),height=dot(N,W);let vertices,faces;
 if(type==='tetrahedron'){
  if(Math.abs(height)<=detBound(W,U,V))return null;
  vertices=points;faces=[[0,2,1],[0,1,3],[1,2,3],[2,0,3]];
 }else if(type==='cuboid'){
  if(Math.abs(height)<=detBound(W,U,V)||[[U,V],[U,W],[V,W]].some(([x,y])=>Math.abs(dot(x,y))>EPS*norm(x)*norm(y)))return null;
  vertices=[a,b,add(b,v),c,d,add(b,w),add(add(b,v),w),add(c,w)];
  faces=[[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]];
 }else if(type==='prism'){
  if(Math.abs(height)<=detBound(W,U,V))return null;
  vertices=[a,b,c,d,add(b,w),add(c,w)];faces=[[0,2,1],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]];
 }else{
  // Ordered convex quadrilateral base A,B,C,D and apex E.
  const edge=unit(sub(c,b)),n=cross(U,edge);if(!crossNonzero(U,edge,n)||Math.abs(dot(n,W))>roundoff*norm(n)*Math.max(1,...points.flatMap(p=>p.map(x=>Math.abs(x)/size)))||Math.abs(dot(n,unit(sub(e,a))))<=detBound(unit(sub(e,a)),U,unit(sub(c,b))))return null;
  const base=points.slice(0,4).map(p=>unit(sub(p,a)));
  for(let i=0;i<4;i++){const x=sub(base[(i+1)%4],base[i]),y=sub(base[(i+2)%4],base[(i+1)%4]);if(dot(n,cross(x,y))<=detBound(n,x,y))return null;}
  vertices=points;faces=[[0,3,2,1],[0,1,4],[1,2,4],[2,3,4],[3,0,4]];
 }
 // Orient each face outward relative to an interior vertex average.
 const center=vertices.reduce((s,p)=>add(s,unit(sub(p,a))),[0,0,0]).map(x=>x/vertices.length);
 const local=vertices.map(p=>unit(sub(p,a)));let area=0,volume=0;const edges=new Map();
 faces=faces.map(face=>{
  const p=local[face[0]],q=local[face[1]],r=local[face[2]];
  if(dot(cross(sub(q,p),sub(r,p)),sub(center,p))>0)face=[...face].reverse();
  for(let i=1;i<face.length-1;i++){
   const x=sub(local[face[0]],center),y=sub(local[face[i]],center),z=sub(local[face[i+1]],center);
   area+=norm(cross(sub(y,x),sub(z,x)))/2;volume+=dot(x,cross(y,z))/6;
  }
  face.forEach((i,j)=>{const k=face[(j+1)%face.length],pair=[i,k].sort((a,b)=>a-b);edges.set(pair.join(','),pair);});return face;
 });
 return {vertices:vertices.map(p=>[...p]),faces,edges:[...edges.values()],surfaceArea:area*size**2,volume:Math.abs(volume)*size**3};
}

// Base center, axial endpoint (top center or apex), point on base rim.
export function curvedSolid(type,[center,top,rim]){
 const axis=sub(top,center),height=norm(axis),radial=sub(rim,center),radius=norm(radial);
 if(!height||!radius)return null;
 const n=axis.map(x=>x/height),u=radial.map(x=>x/radius);
 if(Math.abs(dot(n,u))>EPS)return null;
 const v=cross(n,u),N=64;
 const ring=c=>Array.from({length:N},(_,i)=>c.map((x,k)=>x+radius*(Math.cos(2*Math.PI*i/N)*u[k]+Math.sin(2*Math.PI*i/N)*v[k])));
 const cylinder=type==='cylinder',vertices=[...ring(center),...(cylinder?ring(top):[top])];
 const faces=[Array.from({length:N},(_,i)=>N-1-i)];
 if(cylinder)faces.push(Array.from({length:N},(_,i)=>N+i));
 for(let i=0;i<N;i++){const j=(i+1)%N;faces.push(cylinder?[i,j,N+j,N+i]:[i,j,N]);}
 return {center,top,n,u,v,radius,height,vertices,faces,surfaceArea:Math.PI*radius*(cylinder?2*(radius+height):radius+Math.hypot(radius,height)),volume:Math.PI*radius**2*height/(cylinder?1:3)};
}
export function curvedSolidPaths(type,s,camera){
 const N=64,cylinder=type==='cylinder',base=s.vertices.slice(0,N),top=s.vertices.slice(N),paths=[[...base,base[0]]];
 if(cylinder)paths.push([...top,top[0]]);
 const eye=camera?.perspectiveMode?sub(camera.eye,cylinder?s.center:s.top):camera?.viewAxis;
 const x=eye?dot(eye,s.u):1,y=eye?dot(eye,s.v):0,L=Math.hypot(x,y);
 const target=camera?.perspectiveMode?(cylinder?s.radius:-s.radius/s.height*dot(eye,s.n)):(cylinder||!eye?0:-s.radius/s.height*dot(eye,s.n));
 if(L&&Math.abs(target)<=L){
  const phi=Math.atan2(y,x),delta=Math.acos(Math.max(-1,Math.min(1,target/L)));
  for(const t of [phi+delta,phi-delta]){
   const offset=s.u.map((v,i)=>s.radius*(Math.cos(t)*v+Math.sin(t)*s.v[i]));
   paths.push([add(s.center,offset),cylinder?add(s.top,offset):s.top]);
  }
 }
 return paths;
}

// Exact convex polyhedral section; tangent vertices and edges are not polygons.
export function spatialPolyhedralSection(s,plane){
 if(!s?.edges?.length||!plane?.origin||!plane?.normal)return null;
 const n=plane.normal,L=norm(n);if(!L)return null;
 const normal=n.map(v=>v/L),origin=s.vertices[0],size=Math.max(...s.vertices.map(p=>norm(sub(p,origin))));if(!size)return null;
 const points=s.vertices.map(p=>sub(p,origin).map(v=>v/size));
 const ds=s.vertices.map(p=>{const d=sub(p,plane.origin),x=dot(d,normal);return Math.abs(x)<=roundoff*d.reduce((sum,v,i)=>sum+Math.abs(v*normal[i]),0)?0:x/size;}),hits=[],seen=new Set();
 const addVertex=i=>{if(!seen.has(i)){seen.add(i);hits.push(points[i]);}};
 for(const [i,j] of s.edges){const a=points[i],b=points[j],x=ds[i],y=ds[j];if(x===0)addVertex(i);if(y===0)addVertex(j);if(x>0&&y<0||x<0&&y>0)hits.push(a.map((v,k)=>v+(b[k]-v)*x/(x-y)));}
 if(hits.length<3)return null;
 const center=hits.reduce(add,[0,0,0]).map(v=>v/hits.length),axis=Math.abs(normal[0])<.8?[1,0,0]:[0,1,0],raw=cross(normal,axis),u=raw.map(v=>v/norm(raw)),v=cross(normal,u);
 hits.sort((a,b)=>Math.atan2(dot(sub(a,center),v),dot(sub(a,center),u))-Math.atan2(dot(sub(b,center),v),dot(sub(b,center),u)));
 const area=hits.reduce((sum,p,i)=>sum+dot(cross(sub(p,center),sub(hits[(i+1)%hits.length],center)),normal)/2,0);
 return area>0?{vertices:hits.map(p=>add(origin,p.map(v=>v*size))),normal,area:area*size**2}:null;
}

// A curved section is the intersection of an analytic finite solid and plane.
// Its sampled boundary is solely for rendering and approximate measurements.
// Exact measurements are retained for circles, rectangles and axial triangles.
export function spatialCurvedSection(type,s,plane){
 if(!['cylinder','cone'].includes(type)||!s?.n||!plane?.normal||!plane?.origin)return null;
 const length=norm(plane.normal),scale=Math.max(s.radius,s.height);
 if(!length||!scale||!Number.isFinite(scale))return null;
 const normal=plane.normal.map(v=>v/length),r=s.radius/scale,h=s.height/scale,cylinder=type==='cylinder';
 const frame=[s.u,s.v,s.n],N=frame.map(v=>dot(normal,v)),d=dot(sub(plane.origin,s.center),normal)/scale;
 const rho=Math.hypot(N[0],N[1]);
 const zeroDot=(a,b)=>Math.abs(dot(a,b))<=roundoff*a.reduce((sum,x,i)=>sum+Math.abs(x*b[i]),0);
 const world=p=>s.center.map((v,i)=>v+scale*p.reduce((sum,x,j)=>sum+x*frame[j][i],0));
 const finish=(vertices,sectionKind,area,perimeter,approximateMeasurements=false)=>({
  vertices:vertices.map(world),normal,sectionKind,area:area*scale**2,perimeter:perimeter*scale,approximateMeasurements,
 });
 if(zeroDot(normal,s.u)&&zeroDot(normal,s.v)){
  const z=d/N[2];if(z< -roundoff*h||z>h+roundoff*h)return null;
  const t=Math.max(0,Math.min(h,z)),radius=cylinder?r:r*(1-t/h);if(radius<=0)return null;
  const vertices=Array.from({length:128},(_,i)=>[radius*Math.cos(i*Math.PI/64),radius*Math.sin(i*Math.PI/64),t]);
  return finish(vertices,'circle',Math.PI*radius**2,2*Math.PI*radius);
 }
 const radial=[N[0]/rho,N[1]/rho,0],along=[-radial[1],radial[0],0];
 if(zeroDot(normal,s.n)&&(cylinder||zeroDot(sub(plane.origin,s.center),normal))){
  const offset=d/rho;if(Math.abs(offset)>=r)return null;
  const half=Math.sqrt((r-offset)*(r+offset)),base=radial.map(v=>v*offset);
  const a=base.map((v,i)=>v-half*along[i]),b=base.map((v,i)=>v+half*along[i]);
  if(cylinder)return finish([a,b,[b[0],b[1],h],[a[0],a[1],h]],'rectangle',2*half*h,4*half+2*h);
  return finish([a,b,[0,0,h]],'triangle',half*h,2*half+2*Math.hypot(half,h));
 }
 // An unclipped oblique cylinder section is an ellipse. Sampling the base
 // circle uniformly and lifting onto the plane avoids angular-ray clustering
 // in elongated ellipses. Keep the sampled-measurement contract.
 if(cylinder&&N[2]!==0){
  const z=d/N[2],amplitude=r*rho/Math.abs(N[2]);
  if(z-amplitude>=0&&z+amplitude<=h){
   const count=256,vertices=Array.from({length:count},(_,i)=>{
    const t=2*Math.PI*i/count,x=r*Math.cos(t),y=r*Math.sin(t);
    return [x,y,(d-N[0]*x-N[1]*y)/N[2]];
   });
   const area=count/2*r*r*Math.sin(2*Math.PI/count)/Math.abs(N[2]);
   const perimeter=vertices.reduce((sum,p,i)=>sum+norm(sub(p,vertices[(i+1)%count])),0);
   return {...finish(vertices,'curved',area,perimeter,true),analyticSection:{type,center:[...s.center],axis:[...s.n],radius:s.radius,height:s.height,origin:[...plane.origin],normal}};
  }
 }
 // Support points of the closed convex body in the two normal directions.
 // Strictly interior sections have a seed obtained by interpolating from an
 // interior axis point to an extremal support point. Tangencies are excluded.
 const support=sign=>{
  const cap=h*sign*N[2],side=r*rho;
  if(!cylinder&&cap>side)return [0,0,h];
  return [sign*r*radial[0],sign*r*radial[1],cylinder&&cap>0?h:0];
 };
 const low=support(-1),high=support(1),min=dot(N,low),max=dot(N,high);
 if(d<=min+roundoff*Math.max(Math.abs(d),Math.abs(min))||d>=max-roundoff*Math.max(Math.abs(d),Math.abs(max)))return null;
 const anchor=[0,0,cylinder?h/2:h/3],delta=d-dot(N,anchor),extreme=delta>=0?high:low;
 const fraction=delta===0?0:delta/dot(N,sub(extreme,anchor));
 const seed=anchor.map((v,i)=>v+fraction*(extreme[i]-v));
 const axis=Math.abs(N[0])<.8?[1,0,0]:[0,1,0],raw=cross(N,axis),u=raw.map(v=>v/norm(raw)),v=cross(N,u);
 // Each ray intersects the convex body in an interval. Bisection in the
 // normalized coordinates avoids ill-conditioned quadratic root subtraction.
 // All returned vertices lie on the analytic boundary to numeric tolerance.
 const inside=([x,y,z])=>z>=0&&z<=h&&Math.hypot(x,y)<=(cylinder?r:r*(1-z/h));
 const vertices=Array.from({length:256},(_,i)=>{
  const theta=i*2*Math.PI/256,w=u.map((x,j)=>x*Math.cos(theta)+v[j]*Math.sin(theta));
  let lo=0,hi=2*Math.hypot(2*r,h);
  for(let j=0;j<48;j++){const mid=(lo+hi)/2;if(inside(seed.map((x,k)=>x+mid*w[k])))lo=mid;else hi=mid;}
  return seed.map((x,j)=>x+lo*w[j]);
 });
 let area=0,perimeter=0;
 vertices.forEach((p,i)=>{const q=vertices[(i+1)%vertices.length];area+=norm(cross(sub(p,seed),sub(q,seed)))/2;perimeter+=norm(sub(p,q));});
 if(!(area>0&&perimeter>0))return null;
 return {...finish(vertices,'curved',area,perimeter,true),analyticSection:{type,center:[...s.center],axis:[...s.n],radius:s.radius,height:s.height,origin:[...plane.origin],normal}};
}
