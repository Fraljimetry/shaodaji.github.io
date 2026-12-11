import test from 'node:test';
import assert from 'node:assert/strict';
import {newScene3D,add3DPlot,sample3DPlot,project3DScene,create3DProjectionTask,MAX_3D_MULTI_FACES,meshCacheStats} from '../src/plot3d.mjs';
for(const [kind,expr] of [['surface3d',['1/(x-y)']],['surface3d',['sqrt(x-y)']],['parametric3d',['cos(u)*sin(v)','sin(u)*sin(v)','cos(v)']],['implicit3d',['x^2+y^2+z^2=4']],['domain3d',['1/z']]]){
 test(`dense finite sampling ${kind}: ${expr[0]}`,()=>{
  const s=newScene3D(),p=add3DPlot(s,kind,expr);const m=sample3DPlot(p,56);
  assert.ok(m.faces.length>0);assert.ok(!m.limited);assert.ok(m.faces.every(f=>f.every(v=>v.every(Number.isFinite))));
 });
}
test('mixed dense scene preserves all surface colors, cache reuse and cooperative parity',()=>{
 const s=newScene3D();s.options.detail=64;
 for(let i=0;i<8;i++){const p=add3DPlot(s,'surface3d',[`sin(${i+1}*x)*cos(y)+${i}/10`]);p.color='#'+(i+1).toString(16).padStart(6,'0');}
 const a=project3DScene(s,900,600);assert.ok(a.faces.length<=MAX_3D_MULTI_FACES);assert.equal(new Set(a.faces.map(f=>f.color)).size,8);assert.ok(!a.limited);
 s.options.yaw+=15;const b=project3DScene(s,900,600);assert.equal(b.evaluations,0);assert.equal(b.faces.length,a.faces.length);assert.ok(b.faces.every(f=>f.points.every(p=>p.every(Number.isFinite))));
 const t=create3DProjectionTask(s,900,600);let r;do{r=t.step(4);}while(!r.done);assert.deepEqual(t.result,b);assert.ok(meshCacheStats().estimatedBytes<=meshCacheStats().limitBytes);
});
