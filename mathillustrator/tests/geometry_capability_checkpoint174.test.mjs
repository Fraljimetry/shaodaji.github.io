import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {GEOMETRY3D_TYPES,resolveGeometry3D,spatialRelationCandidates,spatialTransformWholeType,spatialPointType} from '../src/geometry3d_model.mjs';
import {extendPlotGeometryAudit} from "./fixtures/spatial_plot_geometry_audit.mjs";
import {SUPPORTED,validateDoc,createResolver,geometricPoint,geometricLine,geometricCircle,newDoc,append} from '../src/model.mjs';
const fixture=name=>JSON.parse(readFileSync(new URL('../tests/fixtures/'+name,import.meta.url)));
import {submit3DAlgebra} from '../src/construction_expression3d.mjs';
import {submit2DAlgebra} from '../src/construction_expression.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(a),Math.abs(b)),`${a} != ${b}`);
const vector=(a,b)=>{assert.equal(a.length,b.length);a.forEach((x,i)=>near(x,b[i]));};
const delta=[1,2,3],origin=[10,11,12];
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const scale=a=>a.map((x,i)=>2*x-origin[i]);
test('every spatial family resolves, and all six transform operations obey the supported role contract',()=>{
 const scene=fixture('spatial_properties_audit.json').scene3d,f=scene.geometry;
 f.push({id:'auditPolytope',type:'polytope',refs:['g1','g2','g3','g4']},{id:'auditRegularSolid',type:'regularSolid',solidKind:'icosahedron',refs:['g1','g2','g3']});
 extendPlotGeometryAudit(scene);
 const spatial=newDoc();spatial.scene3d=scene;
 for(const expression of ['GCA=(0,0,0)','GCB=(2,0,0)','GCC=(0,2,1)','GCD=(3,2,2)','GCArc=CircularArc(GCA,GCB,GCC)','GCEllipse=Ellipse(GCA,GCB,GCC)','GCParabola=Parabola(GCA,GCB,GCC)','GCHyperbola=Hyperbola(GCA,GCB,GCC)','GCPolyline=Polyline(GCA,GCB,GCC,GCD)','GCBezier=Bezier(GCA,GCB,GCC,GCD)','GCSpline=Spline(GCA,GCB,GCC,GCD)','GCClosed=ClosedSpline(GCA,GCB,GCC,GCD)','GCSphere=Sphere(GCA,GCB)','GCInvert=Invert(GCC,GCSphere)'])submit3DAlgebra(spatial,expression);
 const plots=scene.plots;
 const representatives=[...new Map([...f].reverse().map(o=>[o.type,o])).values()];
 assert.deepEqual(representatives.map(o=>o.type).sort(),[...GEOMETRY3D_TYPES].sort());
 f.push({id:'auditO',type:'point',xyz:origin},{id:'auditV',type:'point',xyz:add(origin,delta)},{id:'auditW',type:'point',xyz:[9,10,14]},{id:'auditArrow',type:'arrow',refs:['auditO','auditV']},{id:'auditAxis',type:'line',refs:['auditO','auditV']},{id:'auditPlane',type:'plane',refs:['auditO','auditV','auditW']});
 const base=resolveGeometry3D(f,{},null,plots);let accepted=0,rejected=0;
 for(const o of representatives){
  const before=base.get(o.id);assert.ok(before,o.type);
  const expected=spatialTransformWholeType(o.type)||spatialPointType(o.type);
  for(const [mode,parent,k] of [['translatedPoint','auditArrow'],['rotatedPoint','auditAxis',.6],['reflectedPoint','auditPlane'],['dilatedPoint','auditO',2],['axialReflection','auditAxis'],['pointReflection','auditO']]){
   const cs=spatialRelationCandidates(f,mode,[o.id,parent],k,{},plots);
   assert.equal(cs.length,Number(expected),`${o.type}: ${mode}`);
   if(!expected){rejected++;continue;}
   accepted++;const c=cs[0];assert.deepEqual(c.refs,[o.id,parent]);
   assert.equal(c.type,spatialPointType(o.type)?mode:o.type);
   const after=resolveGeometry3D(JSON.parse(JSON.stringify([...f,c])),{},null,plots).get(c.id);assert.ok(after,`${o.type}: ${mode}`);
   const factor=mode==='dilatedPoint'?2:1;
   for(const [field,power] of [['radius',1],['length',1],['height',1],['area',2],['surfaceArea',2],['volume',3]])if(Number.isFinite(before[field]))near(after[field],before[field]*factor**power);
   const fn=mode==='translatedPoint'?p=>add(p,delta):mode==='dilatedPoint'?scale:null;
   if(fn)for(const field of ['xyz','center','origin','a','b','top'])if(before[field]&&after[field])vector(after[field],fn(before[field]));
  }
 }
 assert.equal(accepted+rejected,GEOMETRY3D_TYPES.length*6);assert.equal(rejected,42);assert.equal(accepted,(GEOMETRY3D_TYPES.length-7)*6);
});
test('planar atlas and supplements cover every persisted type with stable semantic roles after reload',()=>{
 const covered=new Set();
 const differential=newDoc();append(differential,{type:'function',name:'f',expr:'x^2'});
 for(const expression of ['P = PointOnObject(f,parameter=2,constraintMode="plotParameter")','T = Tangent(P)','N = Normal(P)'])submit2DAlgebra(differential,expression);
 const measurements=newDoc();for(const expression of ['A=(0,0)','B=(4,0)','C=(0,3)','T=Polygon(A,B,C)','S=Segment(B,C)','K=CircularArc(A,B,C)','D=Distance(A,B)','M=Area(T)','Q=Perimeter(T)','U=ArcLength(K)','V=Slope(S)'])submit2DAlgebra(measurements,expression);
 for(const raw of [...['mathillustrator_advanced_geometry_atlas.json','planar_inspector_supplement.json','round198_plot2d.json'].map(fixture),differential,measurements]){
  const d=validateDoc(raw),r=createResolver(d),reloaded=validateDoc(JSON.parse(JSON.stringify(d))),r2=createResolver(reloaded);
  for(const o of d.objects){
   covered.add(o.type);const p=reloaded.objects.find(x=>x.id===o.id);assert.ok(p);assert.deepEqual(p.refs,o.refs);
   const roles=[geometricPoint,geometricLine,geometricCircle].map(fn=>fn(o,r));
   assert.deepEqual(roles,[geometricPoint,geometricLine,geometricCircle].map(fn=>fn(p,r2)),o.name);
   assert.ok(roles.filter(Boolean).length<=1,o.name);
  }
 }
 assert.deepEqual([...covered].sort(),[...SUPPORTED].sort());
});
