// Euclidean measurements in world coordinates, independent of projection.
import {safeCoord3D} from './geometry3d_constructions.mjs?cut=round595';
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const norm=a=>Math.hypot(...a);
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
export function spatialDistance(a,b){return safeCoord3D(a)&&safeCoord3D(b)?norm(sub(a,b)):null;}
export function spatialAngle(a,b,c){
 if(![a,b,c].every(safeCoord3D))return null;
 const u=sub(a,b),v=sub(c,b),m=norm(u),n=norm(v);
 if(!m||!n)return null;
 const x=u.map(t=>t/m),y=v.map(t=>t/n);
 return Math.atan2(norm(cross(x,y)),dot(x,y));
}
export function spatialObjectMeasurements(type,shape){
 if(!shape)return [];
 if(type==='distanceMeasurement'&&Number.isFinite(shape.value))return [['Distance',shape.value]];
 if(type==='angleMeasurement'&&Number.isFinite(shape.value))return [['Angle (rad)',shape.value]];
 if(['segment','arrow'].includes(type)&&Number.isFinite(shape.length))return [['Length',shape.length]];
 if(['triangle','polygon'].includes(type)&&Number.isFinite(shape.area))return [['Perimeter',shape.vertices.reduce((s,p,i)=>s+spatialDistance(p,shape.vertices[(i+1)%shape.vertices.length]),0)],['Area',shape.area]];
 if(['circle','planeSphereCircle','sphereSphereCircle','sphere'].includes(type)&&Number.isFinite(shape.radius)&&shape.radius>0){
  const r=shape.radius;
  return type==='sphere'?[['Radius',r],['Surface area',4*Math.PI*r*r],['Volume',4*Math.PI*r*r*r/3]]:[['Radius',r],['Circumference',2*Math.PI*r],['Area',Math.PI*r*r]];
 }
 return [];
}
