import {sub,dot,cross} from './spatial_vector.mjs?cut=round71059057401118319315072415390';
// Euclidean point transformations in world coordinates.
import {safeCoord3D} from './geometry3d_constructions.mjs?cut=round71059057401118319315072415390';
const unit=v=>{if(!safeCoord3D(v))return null;const n=Math.hypot(...v);return n?v.map(x=>x/n):null;};
export function spatialTransformPoint(type,p,parent,parameter){
 if(!safeCoord3D(p)||!parent)return null;
 if(type==='axialReflection')return spatialTransformPoint('rotatedPoint',p,parent,Math.PI);
 if(type==='pointReflection')return spatialTransformPoint('dilatedPoint',p,parent,-1);
 let q;
 if(type==='translatedPoint'){
  if(!safeCoord3D(parent.a)||!safeCoord3D(parent.b))return null;
  // Form the displacement first: adding a distant endpoint to a small
  // source coordinate before subtraction loses the source component.
  q=p.map((v,i)=>v+(parent.b[i]-parent.a[i]));
 }else if(type==='reflectedPoint'){
  const n=unit(parent.normal);if(!n||!safeCoord3D(parent.origin))return null;
  const h=dot(sub(p,parent.origin),n);q=p.map((v,i)=>v-2*h*n[i]);
 }else if(type==='rotatedPoint'){
  const n=unit(parent.d);if(!n||!safeCoord3D(parent.a)||!Number.isFinite(parameter))return null;
  const v=sub(p,parent.a),c=Math.cos(parameter),s=Math.sin(parameter),w=cross(n,v),h=dot(n,v);
  q=v.map((x,i)=>parent.a[i]+c*x+s*w[i]+(1-c)*h*n[i]);
 }else if(type==='dilatedPoint'){
  if(!safeCoord3D(parent.xyz)||!Number.isFinite(parameter))return null;
  q=p.map((v,i)=>parent.xyz[i]+parameter*(v-parent.xyz[i]));
 }
 return safeCoord3D(q)?{xyz:q}:null;
}

// Derived lines and circles have no defining point list. Transform their
// analytic representation directly, without inventing document vertices.
export function spatialTransformDerivedShape(type,shape,parent,k){
 if(type==='axialReflection')return spatialTransformDerivedShape('rotatedPoint',shape,parent,Math.PI);
 if(type==='pointReflection')return spatialTransformDerivedShape('dilatedPoint',shape,parent,-1);
 const factor=type==='dilatedPoint'?k:1;
 if(!Number.isFinite(factor)||factor===0)return null;
 const direction=v=>{
  const q=type==='translatedPoint'?v:type==='dilatedPoint'?v.map(x=>Math.sign(k)*x):spatialTransformPoint(type,v,type==='rotatedPoint'?{...parent,a:[0,0,0]}:{...parent,origin:[0,0,0]},k)?.xyz;
  return unit(q);
 };
 if(shape.d&&shape.domain==='segment'){const a=spatialTransformPoint(type,shape.a,parent,k)?.xyz,b=spatialTransformPoint(type,shape.b,parent,k)?.xyz;if(!a||!b)return null;const delta=sub(b,a),length=Math.hypot(...delta);return length>0&&Number.isFinite(length)?{a,b,d:delta.map(v=>v/length),length,domain:'segment'}:null;}
 if(shape.d){
  const a=spatialTransformPoint(type,shape.a,parent,k)?.xyz,d=direction(shape.d);
  return a&&d?{a,d,domain:'infinite'}:null;
 }
 if(shape.origin){const origin=spatialTransformPoint(type,shape.origin,parent,k)?.xyz,normal=direction(shape.normal);return origin&&normal?{origin,normal}:null;}
 const center=spatialTransformPoint(type,shape.center,parent,k)?.xyz,normal=shape.normal?direction(shape.normal):null,radius=shape.radius*Math.abs(factor);
 return center&&(!shape.normal||normal)&&Number.isFinite(radius)&&radius>0?{center,...(normal?{normal}:{}),radius}:null;
}
