import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,append,validateDoc} from '../src/model.mjs';
import {add3DPlot,validate3D} from '../src/plot3d.mjs';
const copy=x=>JSON.parse(JSON.stringify(x));
const planar=[{type:'function',expr:'x'},{type:'parametric',parameter:'t',xExpr:'cos(t)',yExpr:'sin(t)',tMin:0,tMax:6},{type:'implicit',expr:'x+y',colorRange:true},{type:'vectorField',xExpr:'x',yExpr:'y',density:8,normalized:true},{type:'domainColoring',expr:'z',colorMode:'phase',resolution:64}];
const spatial=[['surface3d',['x+y']],['parametric3d',['u','v','0']],['parametricCurve3d',['t','t','t']],['implicit3d',['x+y+z']],['vector3d',['x','y','z']],['domain3d',['z']]];
for(const spec of planar)test(`${spec.type}: omitted, partial and legacy finite bounds survive project JSON`,()=>{
 for(const region of [undefined,{}, {xMin:-2},{yMax:4},{xMin:-2,xMax:3,yMin:-1,yMax:4}]){
  const d=newDoc();append(d,{...spec,...(region===undefined?{}:{region})});
  const saved=validateDoc(copy(d));assert.deepEqual(saved.objects[0].region,region);
 }
});
for(const [kind,inputs] of spatial)test(`${kind}: finite bounds survive and missing bounds are rejected`,()=>{
 const d=newDoc(),p=add3DPlot(d.scene3d,kind,inputs);const saved=validateDoc(copy(d));assert.deepEqual(saved.scene3d.plots[0].bounds,p.bounds);
 for(const key of Object.keys(p.bounds)){const bad=copy(d.scene3d);delete bad.plots[0].bounds[key];assert.throws(()=>validate3D(bad),/bounds/i);}
});
