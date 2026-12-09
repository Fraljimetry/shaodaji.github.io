import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialConstraintFrame,spatialConstraintFromRay,resolveSpatialConstraint,spatialConstraintParameters,validSpatialConstraint} from '../src/geometry3d_constraints.mjs';
import {resolveGeometry3D,validateGeometry3D} from '../src/geometry3d_model.mjs';
const norm=v=>Math.hypot(...v),unit=v=>v.map(x=>x/norm(v)),sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const near=(a,b,tol=1e-10)=>assert.ok(norm(sub(a,b))<=tol,`${a} != ${b}`);
const p=(id,xyz)=>({id,type:'point',xyz});
const fixture=()=>[p('a',[0,0,0]),p('u',[1,0,-.0199]),p('v',[0,1,-.02]),p('r',[2,0,0]),{id:'plane',type:'plane',refs:['a','u','v']},{id:'sphere',type:'sphere',refs:['a','r']},{id:'ring',type:'planeSphereCircle',refs:['plane','sphere']}];
test('saved derived-circle chart crosses axis-selection boundary continuously',()=>{
 const f=fixture(),s=resolveGeometry3D(f).get('ring'),anchor=spatialConstraintFrame('planeSphereCircle',s);
 const q={id:'q',type:'pointOnObject',refs:['ring'],parameters:[.31],frameNormal:anchor};
 const old={...q,id:'old'};delete old.frameNormal;f.push(q,old);
 const before=resolveGeometry3D(f);near(before.get('q').xyz,before.get('old').xyz);
 f.find(o=>o.id==='u').xyz[2]=-.0201;
 const after=resolveGeometry3D(f),circle=after.get('ring');
 assert.ok(norm(sub(after.get('q').xyz,before.get('q').xyz))<.001);
 // Existing saved objects retain their exact legacy chart behavior.
 assert.ok(norm(sub(after.get('old').xyz,before.get('old').xyz))>1);
 near(after.get('old').xyz,resolveSpatialConstraint('planeSphereCircle',circle,undefined,old.parameters).xyz);
 const radial=sub(after.get('q').xyz,circle.center);
 assert.ok(Math.abs(norm(radial)-circle.radius)<1e-10&&Math.abs(dot(radial,circle.normal))<1e-10);
 const xyz=after.get('q').xyz,ray={origin:xyz.map((x,i)=>x+5*circle.normal[i]),direction:circle.normal.map(x=>-x),forwardOnly:true};
 const params=spatialConstraintFromRay('planeSphereCircle',circle,undefined,ray,q.parameters,false,anchor);
 near(resolveSpatialConstraint('planeSphereCircle',circle,undefined,params,anchor).xyz,xyz);
 assert.deepEqual(resolveGeometry3D(JSON.parse(JSON.stringify(f)).reverse()),after);
 const u=f.find(o=>o.id==='u'),prior=[...u.xyz];u.xyz=[0,0,0];assert.equal(resolveGeometry3D(f).get('q'),null);u.xyz=prior;near(resolveGeometry3D(f).get('q').xyz,xyz);
});
test('derived-plane chart remains continuous and finite across ordinary rotations',()=>{
 const type='perpendicularPlane',shape={origin:[1,2,3],normal:unit([.0199,.02,1])},anchor=spatialConstraintFrame(type,shape),params=[2,-1];
 const before=resolveSpatialConstraint(type,shape,undefined,params,anchor).xyz;
 for(let i=0;i<=40;i++){
  const next={...shape,normal:unit([.0199+i*.000005,.02,1])},q=resolveSpatialConstraint(type,next,undefined,params,anchor).xyz;
  assert.ok(norm(sub(q,before))<.001&&Math.abs(dot(sub(q,next.origin),next.normal))<1e-10);
  near(spatialConstraintParameters(type,next,undefined,q,anchor),params);
 }
 const opposite={...shape,normal:shape.normal.map(x=>-x)},q=resolveSpatialConstraint(type,opposite,undefined,params,anchor).xyz;
 assert.ok(q.every(Number.isFinite)&&Math.abs(dot(sub(q,opposite.origin),opposite.normal))<1e-10);
});
test('frame metadata is optional, dense, unit, and limited to derived constraints',()=>{
 const f=fixture();
 for(const frameNormal of [[0,0,0],[1,1,0],Array(3),null,[NaN,0,1]]){
  assert.equal(validSpatialConstraint('planeSphereCircle',[0],frameNormal),false);
  assert.throws(()=>validateGeometry3D([...f,{id:'q',type:'pointOnObject',refs:['ring'],parameters:[0],frameNormal}]));
 }
 assert.equal(validSpatialConstraint('circle',[0],[0,0,1]),false);
 assert.throws(()=>validateGeometry3D([...f,{id:'q',type:'pointOnObject',refs:['plane'],parameters:[0,0],frameNormal:[0,0,1]}]));
 assert.throws(()=>validateGeometry3D([...f,{...p('q',[0,0,0]),frameNormal:[0,0,1]}]));
});
