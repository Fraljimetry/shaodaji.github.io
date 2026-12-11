// Point and segment visibility against fully opaque projected plot triangles. Translucent
// faces deliberately do not suppress geometry; compositing is a separate task.
export function opaquePointOcclusion(faces,width,height,perspective){
 const validPoint=p=>Array.isArray(p)&&p.length>=3&&Number.isFinite(p[0])&&Number.isFinite(p[1])&&Number.isFinite(p[2])&&(!perspective||p[2]<3.5);
 if(!Number.isFinite(width)||!Number.isFinite(height)||width<=0||height<=0)throw Error('Invalid occlusion viewport.');
 const metric=z=>perspective?1/(3.5-z):z;
 const cell=64,cols=Math.ceil(width/cell),rows=Math.ceil(height/cell),grid=new Map(),wide=[];
 const clamp=(v,n)=>Math.max(0,Math.min(n-1,Math.floor(v/cell)));
 for(const face of faces){
  if(face?.opacity!==1||!Array.isArray(face.points)||face.points.length!==3||!face.points.every(validPoint))continue;
  const [a,b,c]=face.points,dx=b[0]-a[0],dy=b[1]-a[1],ex=c[0]-a[0],ey=c[1]-a[1],det=dx*ey-dy*ex;
  if(!Number.isFinite(det)||Math.abs(det)<1e-10)continue;
  const item={a,b,c,dx,dy,ex,ey,det,depths:[metric(a[2]),metric(b[2]),metric(c[2])]};
  const x0=clamp(Math.min(a[0],b[0],c[0]),cols),x1=clamp(Math.max(a[0],b[0],c[0]),cols);
  const y0=clamp(Math.min(a[1],b[1],c[1]),rows),y1=clamp(Math.max(a[1],b[1],c[1]),rows);
  if((x1-x0+1)*(y1-y0+1)>64){wide.push(item);continue;}
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const k=y*cols+x;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(item);
  }
 }
 const weights=(p,{a,dx,dy,ex,ey,det})=>{
  const x=p[0]-a[0],y=p[1]-a[1],u=(x*ey-y*ex)/det,v=(dx*y-dy*x)/det;
  return [1-u-v,u,v];
 };
 const delta=(p,item,w)=>(0+w[0]*item.depths[0]+w[1]*item.depths[1]+w[2]*item.depths[2])-metric(p[2]);
 const occluded=p=>{
  if(!validPoint(p)||p[0]<0||p[1]<0||p[0]>=width||p[1]>=height)return false;
  const local=grid.get(clamp(p[1],rows)*cols+clamp(p[0],cols));
  for(const bucket of [local,wide]){
   if(!bucket)continue;
   for(const item of bucket){
   const w=weights(p,item);
   if(Math.min(...w)<-1e-9)continue;
   if(delta(p,item,w)>1e-7)return true;
   }
  }
  return false;
 };
 // Barycentric coordinates and reciprocal eye distance are affine along a
 // projected segment. Intersect their half-space intervals, then subtract the
 // union of covered intervals. Depth tolerance uses the same metric as picking.
 occluded.visibleSegments=(a,b)=>{
  if(!validPoint(a)||!validPoint(b))return [];
  const candidates=new Set(wide);
  const x0=clamp(Math.min(a[0],b[0]),cols),x1=clamp(Math.max(a[0],b[0]),cols);
  const y0=clamp(Math.min(a[1],b[1]),rows),y1=clamp(Math.max(a[1],b[1]),rows);
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)for(const item of grid.get(y*cols+x)||[])candidates.add(item);
  const covered=[];
  for(const item of candidates){
   const wa=weights(a,item),wb=weights(b,item);
   let lo=0,hi=1;
   const restrict=(u,v)=>{
    if(u<0&&v<0)return false;
    if(u<0)lo=Math.max(lo,u/(u-v));
    else if(v<0)hi=Math.min(hi,u/(u-v));
    return hi>lo;
   };
   if(!wa.every((w,i)=>restrict(w+1e-9,wb[i]+1e-9)))continue;
   const da=delta(a,item,wa)-1e-7,db=delta(b,item,wb)-1e-7;
   if(Math.max(da,db)<=0||!restrict(da,db))continue;
   covered.push([lo,hi]);
  }
  covered.sort((a,b)=>a[0]-b[0]);
  const point=t=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1]),perspective?3.5-1/((1-t)*metric(a[2])+t*metric(b[2])):a[2]+t*(b[2]-a[2])];
  const visible=[];let end=0;
  for(const [lo,hi] of covered){if(lo>end)visible.push([point(end),point(lo)]);end=Math.max(end,hi);}
  if(end<1)visible.push([point(end),point(1)]);
  return visible;
 };
 return occluded;
}
export function visibleSpatialSegments(occluded,a,b){return occluded.visibleSegments?occluded.visibleSegments(a,b):[[a,b]];}

// Even-odd containment supports concave planar faces. Recover depth from any
// noncollinear triple on the same projected plane, using reciprocal eye depth
// in perspective mode. Edge-on or clipped faces are not interior candidates.
export function projectedFaceHit(vertices,x,y,perspective){
 if(!Number.isFinite(x)||!Number.isFinite(y)||!Array.isArray(vertices)||vertices.length<3||!vertices.every(p=>Array.isArray(p)&&p.length>=3&&p.every(Number.isFinite)&&(!perspective||p[2]<3.5)))return null;
 let inside=false;
 for(let i=0,j=vertices.length-1;i<vertices.length;j=i++){
  const a=vertices[i],b=vertices[j];
  if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside;
 }
 if(!inside)return null;
 const a=vertices[0];
 for(let i=1;i<vertices.length-1;i++){
  const b=vertices[i],c=vertices[i+1],dx=b[0]-a[0],dy=b[1]-a[1],ex=c[0]-a[0],ey=c[1]-a[1],det=dx*ey-dy*ex;
  if(!Number.isFinite(det)||Math.abs(det)<1e-10)continue;
  const u=((x-a[0])*ey-(y-a[1])*ex)/det,v=(dx*(y-a[1])-dy*(x-a[0]))/det;
  const metric=p=>perspective?1/(3.5-p[2]):p[2];
  const depth=(1-u-v)*metric(a)+u*metric(b)+v*metric(c);
  const z=perspective?3.5-1/depth:depth;
  return Number.isFinite(z)&&(!perspective||z<3.5)?[x,y,z]:null;
 }
 return null;
}

// Pick projected plot primitives independently of the SVG/raster paint route.
// Keep one nearest visible candidate per plot; opaque faces hide rear hits.
export function projectedPlotHits(faces,lines,x,y,perspective,occluded=()=>false){
 const hits=new Map();
 const consider=(id,p,distance)=>{
  if(id==null||!p||occluded(p))return;
  const previous=hits.get(id),hit={id,depth:p[2],distance,point:p};
  if(!previous||distance<previous.distance-1||Math.abs(distance-previous.distance)<=1&&p[2]>previous.depth)hits.set(id,hit);
 };
 for(const f of faces){
  if(!(f.opacity>0))continue;
  const p=projectedFaceHit(f.points,x,y,perspective);if(p)consider(f.plotId,p,0);
 }
 for(const l of lines){
  if(!(l.opacity>0))continue;
  const {start:a,end:b}=l,dx=b[0]-a[0],dy=b[1]-a[1],len=dx*dx+dy*dy;
  if(!(len>0))continue;
  const t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/len));
  const p=[a[0]+t*dx,a[1]+t*dy,perspective?3.5-1/((1-t)/(3.5-a[2])+t/(3.5-b[2])):a[2]+t*(b[2]-a[2])];
  const distance=Math.hypot(x-p[0],y-p[1]);
  if(distance<=Math.max(6,(l.width??1.5)/2+4))consider(l.plotId,p,distance);
 }
 return [...hits.values()].sort((a,b)=>b.depth-a.depth||a.distance-b.distance||String(a.id).localeCompare(String(b.id)));
}
