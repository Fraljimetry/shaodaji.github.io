// Bounded BSP for projected convex faces. In perspective, reciprocal eye
// distance (not camera z) is affine on a projected plane. No raster or DOM
// dependencies: the same fragments can be consumed by vector and raster paths.
// Return null on numerical or resource limits; never return a partial ordering.
export function orderProjectedFaces(faces,{perspective=false,maxFragments=8192,maxDepth=128,strokes=[]}={}){
 const metric=z=>perspective?1/(3.5-z):z;
 const inverse=z=>perspective?3.5-1/z:z;
 const eps=1e-10;
 let count=faces.length+strokes.length;
 if(count>maxFragments)return null;
 const plane=points=>{
  const [a,b,c]=points,dx=b[0]-a[0],dy=b[1]-a[1],ex=c[0]-a[0],ey=c[1]-a[1];
  const det=dx*ey-dy*ex;
  if(!Number.isFinite(det)||Math.abs(det)<eps)return null;
  const u=b[2]-a[2],v=c[2]-a[2],px=(u*ey-v*dy)/det,py=(dx*v-ex*u)/det;
  return Number.isFinite(px)&&Number.isFinite(py)?p=>p[2]-a[2]-px*(p[0]-a[0])-py*(p[1]-a[1]):null;
 };
 const items=[];
 for(const face of faces){
  if(face.points?.length!==3||!face.points.every(p=>p.length===3&&p.every(Number.isFinite)&&(!perspective||p[2]<3.5)))return null;
  const points=face.points.map(([x,y,z])=>[x,y,metric(z)]),evaluate=plane(points);
  if(!evaluate)return null;
  items.push({face,points,evaluate});
 }
 for(const stroke of strokes){
  const {start,end,outline}=stroke;
  if(!outline?.length||![start,end].every(p=>p?.length===3&&p.every(Number.isFinite)&&(!perspective||p[2]<3.5)))return null;
  const dx=end[0]-start[0],dy=end[1]-start[1],l2=dx*dx+dy*dy;
  if(!(l2>0))return null;
  const points=outline.map(([x,y])=>[x,y,metric(start[2])+(metric(end[2])-metric(start[2]))*((x-start[0])*dx+(y-start[1])*dy)/l2]);
  if(!points.every(p=>p.every(Number.isFinite)))return null;
  // The shaft and head are one simple polygon. Its depth plane is
  // defined by the projected centerline and constant transverse depth.
  const slope=(metric(end[2])-metric(start[2]))/l2;
  const evaluate=p=>p[2]-metric(start[2])-slope*((p[0]-start[0])*dx+(p[1]-start[1])*dy);
  items.push({stroke,points,evaluate});
 }
 const ordered=[];
 const emitStroke=item=>ordered.push({...item.stroke,paintOutline:item.points.map(p=>p.slice(0,2))});
 function visit(items,depth){
  if(!items.length)return true;
  if(depth>=maxDepth)return false;
  const surfaces=items.filter(item=>item.face);
  const candidates=surfaces.length?surfaces:items.filter(item=>item.evaluate);
  if(!candidates.length){for(const item of items.sort((a,b)=>a.stroke.depth-b.stroke.depth))emitStroke(item);return true;}
  const pivot=candidates[Math.floor(candidates.length/2)],far=[],near=[],same=[];
  for(const item of items){
   if(item===pivot){same.push(item);continue;}
   const distances=item.points.map(pivot.evaluate);
   if(!distances.every(Number.isFinite))return false;
   const signs=distances.map(d=>d>eps?1:d< -eps?-1:0);
   if(!signs.includes(1)&&!signs.includes(-1)){same.push(item);continue;}
   if(!signs.includes(1)){far.push(item);continue;}
   if(!signs.includes(-1)){near.push(item);continue;}
   if(++count>maxFragments)return false;
   const lo=[],hi=[];
   for(let i=0;i<item.points.length;i++){
    const j=(i+1)%item.points.length,a=item.points[i],b=item.points[j];
    if(signs[i]<=0)lo.push(a);if(signs[i]>=0)hi.push(a);
    if(signs[i]*signs[j]<0){const t=distances[i]/(distances[i]-distances[j]),p=a.map((v,k)=>v+(b[k]-v)*t);if(!p.every(Number.isFinite))return false;lo.push(p);hi.push(p);}
   }
   far.push({...item,points:lo});near.push({...item,points:hi});
  }
  if(!visit(far,depth+1))return false;
  for(const item of same){
   if(item.stroke){emitStroke(item);continue;}
   const points=item.points.map(([x,y,z])=>[x,y,inverse(z)]);
   if(!points.every(p=>p.every(Number.isFinite)))return false;
   // Only original triangle edges receive mesh ink. A BSP cut is not
   // a mathematical mesh edge, even when it lies inside another face.
   const meshEdges=[];
   const original=item.face.points;
   const onEdge=(p,a,b)=>{
    const dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy);
    if(length===0)return false;
    const x=p[0]-a[0],y=p[1]-a[1];
    return Math.abs(x*dy-y*dx)<=1e-7*length && x*dx+y*dy>=-1e-7*length && x*dx+y*dy<=length*length+1e-7*length;
   };
   for(let i=0;i<points.length;i++){
    const a=points[i],b=points[(i+1)%points.length];
    if(original.some((u,j)=>onEdge(a,u,original[(j+1)%3])&&onEdge(b,u,original[(j+1)%3])))meshEdges.push([a,b]);
   }
   ordered.push(item.points.length===3&&item.points.every((p,i)=>p[0]===original[i][0]&&p[1]===original[i][1])?{...item.face,points}:{...item.face,points,meshEdges});
  }
  return visit(near,depth+1);
 }
 return visit(items,0)?ordered:null;
}
