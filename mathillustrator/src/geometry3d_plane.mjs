import {safeCoord3D} from './geometry3d_model.mjs?cut=round31931256615146384710518366676';

const axes=Object.freeze({XY:2,XZ:1,YZ:0});
export function constructionPlane(name='XY',offset=0){
 if(!Object.hasOwn(axes,name)||!Number.isFinite(offset)||Math.abs(offset)>=1e9)throw Error('Invalid construction plane.');
 const axis=axes[name],origin=[0,0,0],normal=[0,0,0];
 origin[axis]=offset;normal[axis]=1;
 return {origin,normal};
}
// Ray/plane intersection in world coordinates; edge-on planes have no unique pick.
export function pointOnConstructionPlane(camera,sx,sy,plane){
 if(!safeCoord3D(plane?.origin)||!safeCoord3D(plane?.normal))return null;
 const ray=camera.screenRay(sx,sy);if(!ray)return null;
 const dot=(a,b)=>a.reduce((sum,v,i)=>sum+v*b[i],0);
 const norm=Math.hypot(...plane.normal),den=dot(ray.direction,plane.normal);
 if(norm===0||Math.abs(den)<=1e-10*norm)return null;
 const t=dot(plane.origin.map((v,i)=>v-ray.origin[i]),plane.normal)/den;
 if(ray.forwardOnly&&t<0)return null;
 const result=ray.origin.map((v,i)=>v+t*ray.direction[i]);
 return safeCoord3D(result)?result:null;
}
