import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newScene3D,add3DPlot,sample3DPlot,project3DScene,validate3D,parse3DRangeExpression,create3DProjectionTask} from '../src/plot3d.mjs';
import {parseCurveExpression,parseParametric,parseImplicit,parseVectorField,parseComplexExpression,sampleVectorField,sampleDomainColors,sampleParametricPlot} from '../src/plot_modes.mjs';
import {sampleExplicitPlot,plotPath} from '../src/plot.mjs';

const near=(a,b)=>Math.abs(a-b)<1e-9;
test('Round62: a single undefined 3D surface corner does not erase a valid triangle',()=>{
 const scene=newScene3D(),plot=add3DPlot(scene,'surface3d',['sqrt(x+y+0.2)']);
 const mesh=sample3DPlot(plot,8);
 // In the [-1,0] x [0,1] cell only (-1,0) is outside the real domain.
 const corner=[[0,0],[0,1],[-1,1]];
 assert.ok(mesh.faces.some(tri=>corner.every(([x,y])=>tri.some(p=>near(p[0],x)&&near(p[1],y)))), 'Three finite corner samples must produce the one valid triangle');
 assert.ok(mesh.faces.every(tri=>tri.length===3&&tri.every(p=>p.every(Number.isFinite))));
 const pole=add3DPlot(scene,'surface3d',['1/(x-x)']);
 assert.equal(sample3DPlot(pole,8).faces.length,0,'Fully undefined surface stays empty');
});
test('Round62: numeric plotting parser safety across all five 2D and 3D modes',()=>{
 assert.equal(parseCurveExpression('sin(x)+2pi',['x'])({x:0}),2*Math.PI);
 const f=parseParametric('cos(t)','sin(t)','t');assert.ok(near(f(0)[0],1)&&near(f(Math.PI/2)[1],1));
 assert.ok(near(parseImplicit('x^2+y^2=1')(1,0),0));
 assert.deepEqual(parseVectorField('-y','x')(2,3),[-3,2]);
 assert.ok(parseComplexExpression('z^2+1')(0,1).every(value=>Math.abs(value)<1e-9));
 for(const bad of ['constructor(1)','x.__proto__','sqrt(1,2)'])assert.throws(()=>parseCurveExpression(bad,['x']));
 for(const bad of ['1/0','pi/0','x','alert(1)'])assert.throws(()=>parse3DRangeExpression(bad));
 assert.ok(near(parse3DRangeExpression('2pi'),2*Math.PI));
 const scene=newScene3D();for(const [kind,args] of [['surface3d',['x+y']],['parametric3d',['cos(u)','sin(v)','u+v']],['implicit3d',['x^2+y^2+z^2=1']],['vector3d',['x','y','z']],['domain3d',['z^2+1']]]){
  assert.doesNotThrow(()=>add3DPlot(scene,kind,args));
 }assert.doesNotThrow(()=>validate3D(scene));
});
test('Round62: finite 2D sampling, discontinuity bounds and region work limits',()=>{
 const q=sampleExplicitPlot(x=>1/x,px=>(px-100)/20,y=>100-20*y,200,200,{quality:'balanced'});
 assert.ok(q.segments.length>0&&q.segments.every(s=>s.every(pt=>pt.every(Number.isFinite))));
 assert.ok(!plotPath(q.segments).includes('NaN'));
 const vector=sampleVectorField(parseVectorField('-y','x'),{xMin:-2,xMax:2,yMin:-2,yMax:2},{density:8});
 assert.ok(vector.arrows.length>0&&!vector.limited);
 const colored=sampleDomainColors(parseComplexExpression('z'),{xMin:-2,xMax:2,yMin:-2,yMax:2},{resolution:32,maxEvaluations:2000});
 assert.equal(colored.rgba.length,colored.width*colored.height*4);
 const limited=sampleDomainColors(parseComplexExpression('z'),{xMin:-2,xMax:2,yMin:-2,yMax:2},{resolution:128,maxEvaluations:2000});
 assert.equal(limited.limited,true);assert.equal(limited.rgba.length,0);
});
test('Round62: 3D camera, clipping and cancellation preserve finite complete output',()=>{
 const scene=newScene3D();add3DPlot(scene,'surface3d',['sqrt(x+y+0.2)']);scene.options.detail=22;
 const projected=project3DScene(scene,720,540);
 assert.ok(projected.faces.length>0&&!projected.limited);
 assert.ok(projected.primitives.every(x=>x.kind==='face'||x.kind==='line'));
 assert.ok(projected.faces.every(f=>f.points.every(p=>p.every(Number.isFinite))));
 const job=create3DProjectionTask(structuredClone(scene),720,540);job.step(0);job.cancel();
 assert.equal(job.step(4).cancelled,true);
});
test('Round62: public tutorials do not instruct unsupported geometry command entry',()=>{
 const guide=readFileSync(new URL('../tutorial.html',import.meta.url),'utf8');
 const archive=readFileSync(new URL('../docs/reference/tutorial-extended.html',import.meta.url),'utf8');
 for(const source of [guide,archive]){
  assert.doesNotMatch(source,/<pre>\s*A\s*=\s*\(0,\s*0\)/);
  assert.doesNotMatch(source,/<h2[^>]*>[^<]*Programmatic constructions/);
 }
 assert.match(guide,/2D plotting/);assert.match(guide,/二维绘图/);
 assert.doesNotMatch(guide,/Redraw region<\/strong>/);
});

// R351: visible small step discontinuities cannot be bridged just because
// their midpoint error falls below the normal screen-space tolerance.
test('R351 explicit step separation across quality, height and subpixel offsets',()=>{
 for(const quality of ['fast','balanced','detailed'])for(const h of [.02,.1,.5,2])for(let i=0;i<30;i++){
  const pole=200.03+i*.071;
  const result=sampleExplicitPlot(x=>x<pole?0:h,x=>x,y=>200-100*y,400,400,{quality});
  assert.ok(!result.limited&&result.segments.length>=2);
  assert.ok(result.segments.every(s=>!(s[0][0]<pole&&s.at(-1)[0]>=pole)),`${quality} ${h} ${pole}`);
 }
});
test('R351 continuous steep curves, kinks and plateaus remain connected',()=>{
 for(const quality of ['fast','balanced','detailed'])for(const fn of [x=>.02*x,x=>10*Math.tanh((x-200.123)/2),x=>Math.min(10,Math.max(0,(x-200.123)*5)),x=>Math.abs(x-200.123)/4]){
  const result=sampleExplicitPlot(fn,x=>x,y=>200-y,400,400,{quality});
  assert.equal(result.segments.length,1,quality+' '+fn);assert.ok(!result.limited);
 }
 const result=sampleExplicitPlot(x=>x<200.123?0:10,x=>x,y=>200-y,400,400,{maxEvaluations:10});
 assert.ok(result.limited);assert.equal(result.evaluations,10);
});

// R356: a persistent jump must be recognized even on a nonzero background slope.
test('R356 sloped jumps and continuous controls',()=>{
 for(const quality of ['fast','balanced','detailed'])for(const a of [100.13,100.47,101.11,101.83])for(const h of [2,10,50])for(const slope of [-.5,.1,.5]){
  const r=sampleExplicitPlot(x=>100+slope*x+(x>=a?h:0),x=>x,y=>y,200,400,{quality});
  assert.ok(!r.limited&&r.segments.length>=2);
  assert.ok(r.segments.every(s=>!(s[0][0]<a&&s.at(-1)[0]>=a)),`${quality} ${a} ${h} ${slope}`);
 }
 for(const quality of ['fast','balanced','detailed'])for(const a of [100.13,100.47,101.11,101.83])for(const f of [x=>100+.1*Math.abs(x-a),x=>100+5*Math.abs(x-a),x=>100+20*Math.tanh((x-a)/2),x=>100+Math.min(20,Math.max(0,10*(x-a)))]){
  const r=sampleExplicitPlot(f,x=>x,y=>y,200,400,{quality});
  assert.equal(r.segments.length,1,`${quality} ${a} ${f}`);assert.ok(!r.limited);
 }
});

// R357: vector-valued jumps must not bridge in either screen coordinate.
test('R357 rotated parametric jumps and continuous controls',()=>{
 for(const quality of ['fast','balanced','detailed'])for(const a of [100.13,100.47,101.11,101.83])for(const h of [2,10,50])for(const angle of [0,.7,Math.PI/2]){
  const c=Math.cos(angle),s=Math.sin(angle),project=([x,y])=>[c*x-s*y,s*x+c*y];
  const r=sampleParametricPlot(t=>[t,100+.1*t+(t>=a?h:0)],0,200,project,{quality});
  assert.ok(!r.limited&&r.segments.length>=2);
  const parameter=p=>c*p[0]+s*p[1];
  assert.ok(r.segments.every(seg=>!(parameter(seg[0])<a&&parameter(seg.at(-1))>=a)),`${quality} ${a} ${h} ${angle}`);
 }
 for(const quality of ['fast','balanced','detailed'])for(const a of [100.13,100.47,101.11,101.83])for(const f of [t=>[t,100+.1*Math.abs(t-a)],t=>[t,100+5*Math.abs(t-a)],t=>[t,100+20*Math.tanh((t-a)/2)],t=>[t,100+Math.min(20,Math.max(0,10*(t-a))) ]]){
  const r=sampleParametricPlot(f,0,200,([x,y])=>[-y,x],{quality});
  assert.equal(r.segments.length,1,`${quality} ${a} ${f}`);assert.ok(!r.limited);
 }
 const limited=sampleParametricPlot(t=>[t,Math.floor(t)],0,200,p=>p,{maxEvaluations:100});
 assert.ok(limited.limited);assert.equal(limited.evaluations,100);
});
