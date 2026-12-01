import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newDoc,append,validateDoc,clone} from '../src/model.mjs';
import {newScene3D,defaultBounds3D,add3DPlot,parse3D,validate3D,sample3DPlot,project3DScene} from '../src/plot3d.mjs';
import {parseParametric,parseComplexExpression,sampleDomainColors} from '../src/plot_modes.mjs';

test('Round39 3D: four plotting families, bounded finite points, reference cube and projection',()=>{
 const scene=newScene3D();const a=add3DPlot(scene,'surface3d',['sin(x)*cos(y)']);const b=add3DPlot(scene,'parametric3d',['2cos(u)*sin(v)','2sin(u)*sin(v)','2cos(v)']);
 const c=add3DPlot(scene,'implicit3d',['x^2+y^2+z^2=4']);const d=add3DPlot(scene,'vector3d',['-y','x','z']);
 assert.equal(parse3D(a)(0,0)[2],0);assert.ok(Math.abs(parse3D(b)(0,Math.PI/2)[0]-2)<1e-8);
 assert.ok(sample3DPlot(a,20).faces.length>100);assert.ok(sample3DPlot(b,20).faces.length>100);
 assert.ok(sample3DPlot(c,18).faces.length>200);assert.ok(sample3DPlot(d,20).lines.length>=80);
 const persp=project3DScene(scene,1000,680);assert.equal(persp.cube.length,12);
 assert.ok(persp.faces.length>300&&persp.lines.length>80);assert.ok(persp.faces.every(f=>f.points.flat().every(Number.isFinite)));
 scene.options.projection='orthographic';const ortho=project3DScene(scene,1000,680);
 assert.notDeepEqual(persp.faces[0].points,ortho.faces[0].points);
 scene.options.cube=false;assert.equal(project3DScene(scene,1000,680).cube.length,0);
});
test('Round39 3D validation: injection blocked, invalid bounds rejected, local 2D projects preserved',()=>{
 const d=newDoc();const pt=append(d,{type:'point',xy:[2,Math.PI]});
 const f=add3DPlot(d.scene3d,'surface3d',['x^2-y^2']);d.settings.plot3dEnabled=true;
 const good=validateDoc(clone(d));assert.equal(good.objects[0].id,pt.id);assert.equal(good.scene3d.plots[0].id,f.id);
 const schema=JSON.parse(readFileSync(new URL('../docs/schemas/project-v1.schema.json',import.meta.url)));
 assert.ok(schema.$defs.scene3d);assert.ok(schema.$defs.settings.properties.plot3dEnabled);
 const legacy=clone(d);delete legacy.scene3d;delete legacy.settings.plot3dEnabled;
 assert.equal(validateDoc(legacy).objects[0].id,pt.id);
 const badToggle=clone(legacy);badToggle.settings.plot3dEnabled=true;assert.throws(()=>validateDoc(badToggle));
 for(const patch of [{kind:'unknown'},{a:'window.alert(1)'},{bounds:{...f.bounds,xMax:-5}},{color:'#abc'},{opacity:20},{id:0}]){
  const bad=clone(d);Object.assign(bad.scene3d.plots[0],patch);assert.throws(()=>validateDoc(bad),JSON.stringify(patch));
 }
 assert.throws(()=>add3DPlot(newScene3D(),'surface3d',['process.exit()']));
 assert.throws(()=>add3DPlot(newScene3D(),'implicit3d',['x=y=z']));
 assert.throws(()=>add3DPlot(newScene3D(),'parametric3d',['u','v','t']));
 assert.throws(()=>add3DPlot(newScene3D(),'vector3d',['x','y','unknown']));
});
test('Round39 3D singularities and resource caps fail closed under dense scene',()=>{
 const s=newScene3D();const f=add3DPlot(s,'surface3d',['1/(x-x)']);assert.equal(sample3DPlot(f,44).faces.length,0);
 s.plots.length=0;s.nextId=1;
 for(let i=0;i<25;i++)add3DPlot(s,'surface3d',[`sin(x+${i/10})*cos(y)`]);
 // Simulate a pre-R42 legacy scene with more than three unhidden entries.
 for(const p of s.plots)p.hidden=false;
 s.options.detail=30;
 const result=project3DScene(s,1400,900);
 assert.equal(result.limited,true,'Global 3D geometry budget must prevent false-success heavy exports');
 assert.ok(result.faces.length<=66000,'Global face cap');
 assert.ok(result.evaluations<25*31*31,'Global scene stops sampling on limit');
 assert.ok(result.faces.every(f=>f.points.every(p=>p.every(Number.isFinite))));
});
test('Round39 domain-coloring high resolution, legacy u=v and budget guard',()=>{
 const r={xMin:-3,xMax:3,yMin:-2,yMax:2};
 const f=parseComplexExpression('z^2+sin(z)+1');
 const high=sampleDomainColors(f,r,{resolution:768,maxEvaluations:800000});
 assert.equal(high.width,768);assert.ok(high.height>=500&&high.rgba.length>1e6&&!high.limited);
 assert.equal(sampleDomainColors(f,r,{resolution:1024,maxEvaluations:100}).limited,true);
 assert.deepEqual(parseParametric('u^2','v^2')(3),[9,9]);
});

test('Round39 all extended plotting budget choices agree between model and JSON Schema',()=>{
 const schema=JSON.parse(readFileSync(new URL('../docs/schemas/project-v1.schema.json',import.meta.url)));
 const allowed=[20000,40000,80000,250000,500000,1000000];
 assert.deepEqual(schema.$defs.settings.properties.plotBudget.enum,allowed);
 for(const value of allowed){const doc=newDoc();doc.settings.plotBudget=value;assert.equal(validateDoc(doc).settings.plotBudget,value);}
 const invalid=newDoc();invalid.settings.plotBudget=999999;assert.throws(()=>validateDoc(invalid));
});

// The components describe a direction, not a point in world coordinates.
test('R349 normalized 3D vectors retain geometry and finite magnitudes across large scales',()=>{
 const scene=newScene3D(),p=add3DPlot(scene,'vector3d',['3','-4','12']);
 p.colorRange=true;
 const baseline=sample3DPlot(p,22);
 assert.equal(baseline.lines.length,125);
 for(const scale of ['10^(-8)','1','10^5','10^6','10^8','10^100','10^300']){
  [p.a,p.b,p.c]=['3','-4','12'].map(v=>`(${v})*(${scale})`);
  const sampled=sample3DPlot(p,22),projected=project3DScene(scene,800,600);
  assert.equal(sampled.lines.length,125,scale);
  assert.equal(projected.lines.length,125,scale);
  for(let i=0;i<125;i++){
   const line=sampled.lines[i];
   assert.ok(Number.isFinite(line.magnitude)&&line.magnitude>0,scale);
   for(let k=0;k<2;k++)for(let j=0;j<3;j++)assert.ok(Math.abs(line.endpoints[k][j]-baseline.lines[i].endpoints[k][j])<1e-12,scale);
  }
 }
 for(const value of ['999999','1000000','1000001']){
  [p.a,p.b,p.c]=[value,value,value];
  assert.equal(sample3DPlot(p,22).lines.length,125,value);
 }
 // Unnormalized vectors still use the original bounded length policy.
 p.normalized=false;[p.a,p.b,p.c]=['1','0','0'];
 const small=sample3DPlot(p,22).lines[0];
 p.a='10^100';const large=sample3DPlot(p,22).lines[0];
 const length=line=>Math.hypot(...line.endpoints[1].map((v,i)=>v-line.endpoints[0][i]));
 assert.ok(Math.abs(length(large)/length(small)-1.8)<1e-12);
 // Preserve zero/near-zero and nonfinite magnitude rejection.
 for(const value of ['0','10^(-12)','1/0','10^309']){
  [p.a,p.b,p.c]=[value,value,value];
  assert.equal(sample3DPlot(p,22).lines.length,0,value);
 }
});

// Sign-changing divisors must not create triangles across off-grid poles.
test('R350 surface mesh separates reciprocal poles while preserving continuous surfaces',()=>{
 for(const detail of [8,17,32,64,96])for(const a of [.011,.123,.271])for(const gain of [.01,.1,1]){
  const p=add3DPlot(newScene3D(),'surface3d',[`${gain}/(x-${a})`]);
  const mesh=sample3DPlot(p,detail);
  assert.ok(mesh.faces.length>0);
  assert.ok(mesh.faces.every(f=>!(Math.min(...f.map(v=>v[0]))<a&&Math.max(...f.map(v=>v[0]))>a)),`${detail}, ${a}, ${gain}`);
 }
 for(const detail of [8,32,96])for(const formula of ['x/2','x/(1+y^2)','1000*x/(1+1000000*x^2)']){
  const p=add3DPlot(newScene3D(),'surface3d',[formula]);
  const mesh=sample3DPlot(p,detail);
  assert.equal(mesh.faces.length,2*detail*detail,formula);
  assert.equal(mesh.evaluations,(detail+1)**2);
 }
});

// R354: observe divisors in every parametric coordinate, in parameter space.
test('R354 parametric mesh separates sign-changing poles in all coordinates',()=>{
 for(const n of [8,17,32,64,96])for(const a of [.113,.237,.419])for(const g of [.001,.01,.1])for(let axis=0;axis<3;axis++){
  const expressions=['u','v',`${g}/(u-${a})`];
  const rotated=expressions.slice(axis).concat(expressions.slice(0,axis));
  const uAxis=rotated.indexOf('u');
  const p=add3DPlot(newScene3D(),'parametric3d',rotated);
  Object.assign(p,{uMin:-4,uMax:4,vMin:-4,vMax:4});
  const r=sample3DPlot(p,n);
  assert.ok(r.faces.length>0&&!r.limited);
  assert.equal(r.evaluations,(n+1)**2);
  assert.ok(r.faces.every(f=>!(Math.min(...f.map(v=>v[uAxis]))<a-1e-9&&Math.max(...f.map(v=>v[uAxis]))>a+1e-9)),`${n} ${a} ${g} ${axis}`);
 }
 for(const n of [8,32,96])for(const expressions of [['u','v','u/2'],['u/2','v/(1+u^2)','0'],['u','v','u/(1+v^2)']]){
  const p=add3DPlot(newScene3D(),'parametric3d',expressions);
  Object.assign(p,{uMin:-4,uMax:4,vMin:-4,vMax:4});
  const r=sample3DPlot(p,n);
  assert.equal(r.faces.length,2*n*n);assert.equal(r.evaluations,(n+1)**2);
 }
});

// R355: a positive even power can conceal a sign-changing zero of its base.
test('R355 even-power divisors separate surface poles without extra sampling',()=>{
 for(const n of [8,17,32,64,96])for(const a of [.113,.237,.419])for(const g of [.001,.01,.1])for(const kind of ['surface3d','parametric3d']){
  const variable=kind==='surface3d'?'x':'u',expr=`${g}/((${variable}-${a})^2)`;
  const p=add3DPlot(newScene3D(),kind,kind==='surface3d'?[expr]:['u','v',expr]);
  if(kind==='parametric3d')Object.assign(p,{uMin:-4,uMax:4,vMin:-4,vMax:4});
  const r=sample3DPlot(p,n);
  assert.ok(r.faces.length>0&&!r.limited);
  assert.equal(r.evaluations,(n+1)**2);
  assert.ok(r.faces.every(f=>!(Math.min(...f.map(v=>v[0]))<a-1e-9&&Math.max(...f.map(v=>v[0]))>a+1e-9)),`${kind} ${n} ${a} ${g}`);
 }
 for(const n of [8,32,96])for(const expr of ['1/((1+x^2)^2)','1/((x-0.2)^0)','0.1/((1+x^2)^4)']){
  const p=add3DPlot(newScene3D(),'surface3d',[expr]),r=sample3DPlot(p,n);
  assert.equal(r.faces.length,2*n*n,expr);assert.equal(r.evaluations,(n+1)**2);
 }
});
// R371: a contracting bracket can straddle a nonzero jump in an implicit field.
test('R371 root-free discontinuities do not produce implicit meshes',()=>{
 for(const n of [8,17,32])for(const a of [.113,.237,.419])for(const axis of ['x','y','z']){
  const d=`(${axis}-${a})`;
  const expr=`(2*floor(${d})+1)*(.01+abs(${d}))`;
  const r=sample3DPlot(add3DPlot(newScene3D(),'implicit3d',[expr]),n);
  assert.equal(r.faces.length,0,`${n} ${expr}`);assert.ok(!r.limited);
  const smooth=sample3DPlot(add3DPlot(newScene3D(),'implicit3d',[`${d}+0*floor(${axis})`]),n);
  const reference=sample3DPlot(add3DPlot(newScene3D(),'implicit3d',[d]),n);
  assert.ok(smooth.faces.length>0&&!smooth.limited);
  assert.deepEqual(smooth.faces,reference.faces);
 }
});
