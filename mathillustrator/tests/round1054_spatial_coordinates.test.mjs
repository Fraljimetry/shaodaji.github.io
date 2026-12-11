import test from 'node:test';
import assert from 'node:assert/strict';
import {newScene3D,add3DPlot,parse3D,validate3D,meshKey,sample3DPlot} from '../src/plot3d.mjs';
import {newDoc,validateDoc} from '../src/model.mjs';
import {captureSpatialMixedSelection,pasteSpatialMixedSelection} from '../src/spatial_clipboard.mjs';
const close=(a,b)=>{assert.equal(a.length,b.length);a.forEach((v,i)=>assert.ok(Math.abs(v-b[i])<1e-10,`${v} != ${b[i]}`));};
for(const kind of ['parametricCurve3d','parametric3d']){
 const t=kind==='parametricCurve3d'?'t':'u';
 test(`${kind}: legacy, cylindrical, spherical and signed radius`,()=>{
  const scene=newScene3D(),p=add3DPlot(scene,kind,['2',t,'pi/3']);
  close(parse3D(p)(Math.PI/2,0),[2,Math.PI/2,Math.PI/3]);
  p.coordinateSystem='cylindrical';close(parse3D(p)(Math.PI/2,0),[0,2,Math.PI/3]);
  p.coordinateSystem='spherical';close(parse3D(p)(Math.PI/2,0),[0,Math.sqrt(3),1]);
  p.a='-2';close(parse3D(p)(Math.PI/2,0),[0,-Math.sqrt(3),-1]);
  p.b='1/0';assert.ok(parse3D(p)(0,0).every(Number.isNaN));
 });
 test(`${kind}: cache, validation, document and clipboard`,()=>{
  const doc=newDoc();doc.scene3d=newScene3D();const p=add3DPlot(doc.scene3d,kind,['1',t,'pi/2']);
  const legacy=meshKey(p,22);p.coordinateSystem='cartesian';assert.equal(meshKey(p,22),legacy);
  p.coordinateSystem='spherical';assert.notEqual(meshKey(p,22),legacy);
  const restored=validateDoc(JSON.parse(JSON.stringify(doc)));assert.equal(restored.scene3d.plots[0].coordinateSystem,'spherical');
  const target=newDoc();target.scene3d=newScene3D();pasteSpatialMixedSelection(target,captureSpatialMixedSelection(doc,[],[p.id]));assert.equal(target.scene3d.plots[0].coordinateSystem,'spherical');
  for(const bad of ['polar',null,17])assert.throws(()=>validate3D({...doc.scene3d,plots:[{...p,coordinateSystem:bad}]}),/Invalid spatial coordinate system/);
 });
}
test('cylindrical torus and spherical curve are sampled in Cartesian space',()=>{
 const s=newScene3D(),p=add3DPlot(s,'parametric3d',['2+cos(v)','u','sin(v)']);Object.assign(p,{coordinateSystem:'cylindrical',uMin:0,uMax:2*Math.PI,vMin:0,vMax:2*Math.PI});
 const f=parse3D(p);for(let i=0;i<10;i++){const [x,y,z]=f(i,i/2);assert.ok(Math.abs((Math.hypot(x,y)-2)**2+z*z-1)<1e-10);}
 assert.ok(sample3DPlot(p,22).faces.length>0);
 const q=add3DPlot(s,'parametricCurve3d',['2','3*t','t']);q.coordinateSystem='spherical';const m=sample3DPlot(q,22);assert.ok(m.lines.length>0);for(const l of m.lines)for(const x of l.endpoints)assert.ok(Math.abs(Math.hypot(...x)-2)<1e-10);
});
test('non-parametric plots reject coordinate system',()=>{const s=newScene3D(),p=add3DPlot(s,'surface3d',['x']);p.coordinateSystem='spherical';assert.throws(()=>validate3D(s),/Unexpected 3D plot properties/);});
