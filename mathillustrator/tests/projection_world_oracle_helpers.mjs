// Independent inverse camera and vector operations for RF02/RF03 tests.
export function inverse(p,b,o){
 const yaw=o.yaw*Math.PI/180,pitch=o.pitch*Math.PI/180;
 const k=224*o.zoom*(o.projection==='perspective'?3.5/(3.5-p[2]):1);
 const h=(p[0]-500)/k,v=(p[1]-350)/k,d=p[2];
 const y=v*Math.sin(pitch)+d*Math.cos(pitch);
 const z=-v*Math.cos(pitch)+d*Math.sin(pitch);
 const n=[-h*Math.cos(yaw)-y*Math.sin(yaw),-h*Math.sin(yaw)+y*Math.cos(yaw),z];
 return ['x','y','z'].map((a,i)=>(b[a+'Max']+b[a+'Min'])/2+n[i]*(b[a+'Max']-b[a+'Min'])/2);
}
export const sub=(a,b)=>a.map((v,i)=>v-b[i]);
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
