import {sub,add,dot,cross,norm} from './spatial_vector.mjs?cut=round18497050877321458283297104793';

// Bounded, normalized supporting-plane enumeration for interactive point sets.
// Near-degenerate configurations are deliberately suppressed, not perturbed.
export const MAX_POLYTOPE_POINTS=64;
const TOL=1e-10;
export function convexPolytope(points){
 if(!Array.isArray(points)||points.length<4||points.length>MAX_POLYTOPE_POINTS||!points.every(p=>Array.isArray(p)&&p.length===3&&p.every(x=>Number.isFinite(x)&&Math.abs(x)<1e9)))return null;
 const origin=points[0],size=Math.max(...points.map(p=>norm(sub(p,origin))));
 if(!size)return null;
 const local=[],source=[];
 for(let i=0;i<points.length;i++){
  const p=sub(points[i],origin).map(x=>x/size);
  if(!local.some(q=>norm(sub(p,q))<=TOL)){local.push(p);source.push(i);}
 }
 const n=local.length;if(n<4)return null;
 const planes=new Map();
 for(let i=0;i<n-2;i++)for(let j=i+1;j<n-1;j++)for(let k=j+1;k<n;k++){
  const raw=cross(sub(local[j],local[i]),sub(local[k],local[i])),len=norm(raw);
  if(len<=TOL)continue;
  let normal=raw.map(x=>x/len),positive=false,negative=false;const coplanar=[];
  const [nx,ny,nz]=normal,[ox,oy,oz]=local[i];
  for(let l=0;l<n;l++){
   const q=local[l],d=nx*(q[0]-ox)+ny*(q[1]-oy)+nz*(q[2]-oz);
   if(d>TOL)positive=true;else if(d< -TOL)negative=true;else coplanar.push(l);
   if(positive&&negative)break;
  }
  if(positive===negative)continue;
  if(positive)normal=normal.map(x=>-x);
  const key=coplanar.join(',');if(!planes.has(key))planes.set(key,{normal,coplanar});
 }
 const faces=[];
 for(const {normal,coplanar} of planes.values()){
  const axis=Math.abs(normal[0])<.8?[1,0,0]:[0,1,0],raw=cross(axis,normal),u=raw.map(x=>x/norm(raw)),v=cross(normal,u);
  const projected=coplanar.map(i=>({i,x:dot(local[i],u),y:dot(local[i],v)})).sort((a,b)=>a.x-b.x||a.y-b.y||a.i-b.i);
  const turn=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
  const half=list=>{const h=[];for(const p of list){while(h.length>1&&turn(h.at(-2),h.at(-1),p)<=TOL)h.pop();h.push(p);}return h;};
  const lower=half(projected),upper=half([...projected].reverse());
  const face=[...lower.slice(0,-1),...upper.slice(0,-1)].map(p=>p.i);
  if(face.length<3)return null;faces.push(face);
 }
 const used=[...new Set(faces.flat())].sort((a,b)=>a-b);if(used.length<4||faces.length<4)return null;
 const center=used.reduce((s,i)=>add(s,local[i]),[0,0,0]).map(x=>x/used.length);
 const edges=new Map();let area=0,volume=0;
 for(const face of faces){
  const a=sub(local[face[0]],center);
  for(let j=1;j<face.length-1;j++){
   const b=sub(local[face[j]],center),c=sub(local[face[j+1]],center);
   const signed=dot(a,cross(b,c))/6;if(signed<=0)return null;
   area+=norm(cross(sub(b,a),sub(c,a)))/2;volume+=signed;
  }
  face.forEach((i,j)=>{const k=face[(j+1)%face.length],pair=i<k?[i,k]:[k,i],key=pair.join(',');const e=edges.get(key)||{pair,count:0,direction:0};e.count++;e.direction+=i<k?1:-1;edges.set(key,e);});
 }
 if([...edges.values()].some(e=>e.count!==2||e.direction!==0)||used.length-edges.size+faces.length!==2||volume<=TOL)return null;
 const remap=new Map(used.map((i,j)=>[i,j]));
 return {vertices:used.map(i=>[...points[source[i]]]),faces:faces.map(f=>f.map(i=>remap.get(i))),edges:[...edges.values()].map(e=>e.pair.map(i=>remap.get(i))),surfaceArea:area*size**2,volume:volume*size**3};
}

export const REGULAR_SOLID_KINDS=Object.freeze(['tetrahedron','cube','octahedron','dodecahedron','icosahedron']);
export function regularSolid(points,kind='icosahedron'){
 if(!REGULAR_SOLID_KINDS.includes(kind)||points?.length!==3||!points.every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)))return null;
 const [o,a,b]=points,axis=sub(a,o),r=norm(axis),orient=sub(b,o);if(!r||!norm(orient))return null;
 const z=axis.map(x=>x/r),side=cross(z,orient),s=norm(side);if(s<=TOL*norm(orient))return null;
 const y=side.map(x=>x/s),x=cross(y,z),phi=(1+Math.sqrt(5))/2;
 const signs=[-1,1],cube=signs.flatMap(i=>signs.flatMap(j=>signs.map(k=>[i,j,k])));
 const cyclic=(u,v)=>signs.flatMap(i=>signs.flatMap(j=>[[0,i*u,j*v],[j*v,0,i*u],[i*u,j*v,0]]));
 const vertices=kind==='cube'?cube:kind==='tetrahedron'?cube.filter(p=>p[0]*p[1]*p[2]===1):kind==='octahedron'?signs.flatMap(i=>[[i,0,0],[0,i,0],[0,0,i]]):kind==='icosahedron'?cyclic(1,phi):[...cube,...cyclic(1/phi,phi)];
 // Align a canonical vertex with OA, and an adjacent vertex toward OB.
 const unit=p=>p.map(v=>v/norm(p)),w=unit(vertices[0]);
 const adjacent=vertices.slice(1).sort((p,q)=>dot(q,w)-dot(p,w))[0];
 const v=unit(cross(w,adjacent)),u=cross(v,w);
 return convexPolytope(vertices.map(p=>{const q=unit(p);return o.map((c,i)=>c+r*(dot(q,u)*x[i]+dot(q,v)*y[i]+dot(q,w)*z[i]));}));
}
