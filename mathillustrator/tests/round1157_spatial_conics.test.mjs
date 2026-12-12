import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc} from '../src/model.mjs';
import {submit3DAlgebra as add,spatialConstructionExpression as expr} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {spatialConic,spatialConstructionPaths} from '../src/geometry3d_constructions.mjs';
test('major arc passes through middle point and has exact endpoints',()=>{
 const pts=[[1,0,0],[0,-1,0],[0,1,0]],s=spatialConic('circularArc',pts);
 assert.ok(Math.abs(Math.abs(s.sweep)-3*Math.PI/2)<1e-12);
 const [path]=spatialConstructionPaths('circularArc',s);assert.deepEqual(path[0],pts[0]);assert.deepEqual(path.at(-1),pts[2]);
});
test('ellipse uses orthogonal axes in oblique plane',()=>{
 const s=spatialConic('ellipse',[[0,0,0],[2,2,0],[1,1,3]]);assert.ok(Math.abs(Math.hypot(...s.v)-3)<1e-12);assert.equal(s.u.reduce((v,x,i)=>v+x*s.v[i],0),0);
 const [path]=spatialConstructionPaths('ellipse',s);assert.deepEqual(path[0],path.at(-1));
});
test('dependent conics and chained transformations recover',()=>{
 const d=newDoc();d.settings.plot3dEnabled=true;d.scene3d.geometry=[];
 const a=add(d,'A=(0,0,0)'),b=add(d,'B=(2,0,0)'),c=add(d,'C=(0,0,3)'),e=add(d,'E=Ellipse(A,B,C)'),r=add(d,'R=CircularArc(A,B,C)'),t=add(d,'T=Dilate(E,A,amount=2)'),u=add(d,'U=Dilate(T,A,amount=3)');
 const shape=o=>resolveGeometry3D(d.scene3d.geometry).get(o.id);
 assert.equal(expr(d,e),'Ellipse(A, B, C)');assert.equal(Math.hypot(...shape(u).u),12);assert.ok(shape(r));
 c.xyz=[4,0,0];assert.equal(shape(e),null);assert.equal(shape(r),null);assert.equal(shape(u),null);c.xyz=[0,0,3];assert.ok(shape(u));
 assert.deepEqual(resolveGeometry3D(JSON.parse(JSON.stringify(d.scene3d.geometry))),resolveGeometry3D(d.scene3d.geometry));
});
test('oblique parabola satisfies focus-directrix identity',()=>{
 const a=[0,2,2],b=[-1,0,0],c=[1,0,0],s=spatialConic('parabola',[a,b,c]);
 for(const p of spatialConstructionPaths('parabola',s)[0])assert.ok(Math.abs(Math.hypot(...p.map((v,i)=>v-a[i]))-Math.hypot(p[1],p[2]))<1e-10);
 assert.equal(spatialConic('parabola',[[0,0,0],b,c]),null);
});
test('hyperbola preserves branch and focal distance difference',()=>{
 const a=[-3,0,0],b=[3,0,0],c=[4,2,2],s=spatialConic('hyperbola',[a,b,c]);
 const diff=p=>Math.abs(Math.hypot(...p.map((v,i)=>v-a[i]))-Math.hypot(...p.map((v,i)=>v-b[i])));
 for(const p of spatialConstructionPaths('hyperbola',s)[0]){assert.ok(p[0]>0);assert.ok(Math.abs(diff(p)-diff(c))<1e-10);}
});
test('open conics support expressions, chained transforms and recovery',()=>{
 const d=newDoc();d.settings.plot3dEnabled=true;d.scene3d.geometry=[];
 add(d,'A=(-3,0,0)');add(d,'B=(3,0,0)');const c=add(d,'C=(4,2,2)');const h=add(d,'H=Hyperbola(A,B,C)'),p=add(d,'P=Parabola(C,A,B)'),t=add(d,'T=Dilate(H,A,amount=2)');
 const shape=o=>resolveGeometry3D(d.scene3d.geometry).get(o.id);
 assert.equal(expr(d,h),'Hyperbola(A, B, C)');assert.ok(shape(p));assert.ok(Math.abs(Math.hypot(...shape(t).u)-2*Math.hypot(...shape(h).u))<1e-12);
 c.xyz=[4,0,0];assert.equal(shape(h),null);assert.equal(shape(p),null);assert.equal(shape(t),null);c.xyz=[4,2,2];assert.ok(shape(t));
});
test('adaptive conic outline retains exact endpoints and bounded sample count',()=>{
 const pts=[[1,0,0],[0,-1,0],[0,1,0]],s=spatialConic('circularArc',pts),[path]=spatialConstructionPaths('circularArc',s,null,{project:p=>p.map(x=>x*1e6)});
 assert.ok(path.length>129&&path.length<=1025);assert.deepEqual(path[0],pts[0]);assert.deepEqual(path.at(-1),pts[2]);
});
test('open conics cover distant asymmetric world bounds without fixed span',()=>{
 const bounds={xMin:100,xMax:200,yMin:5000,yMax:6000,zMin:-1,zMax:1};
 const p=spatialConic('parabola',[[2,0,0],[0,-1,0],[0,1,0]]);
 const [path]=spatialConstructionPaths('parabola',p,bounds);
 assert.ok(Math.abs(path[0][1]-5000)<1e-8);assert.ok(Math.abs(path.at(-1)[1]-6000)<1e-8);
 const h=spatialConic('hyperbola',[[-3,0,0],[3,0,0],[4,2,0]]);
 const [curve]=spatialConstructionPaths('hyperbola',h,bounds);
 const ys=curve.map(p=>p[1]);assert.ok(Math.min(...ys)<=5000+1e-8&&Math.max(...ys)>=6000-1e-8);
 assert.ok(curve.every(p=>p.every(Number.isFinite)));
});
