import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newDoc,validateDoc} from '../src/model.mjs';
import {newScene3D,add3DPlot,scene3DBounds,MAX_3D_FACES,MAX_3D_LINES,MAX_3D_EVALUATIONS,meshCacheStats,sample3DPlot,project3DScene,create3DProjectionTask,validate3D} from '../src/plot3d.mjs';

const stored=scene=>JSON.parse(JSON.stringify(scene));
const finiteProjection=frame=>frame.faces.every(f=>f.points.every(p=>p.every(Number.isFinite)))&&frame.cube.every(l=>l.every(p=>p.every(Number.isFinite)));

test('Round520: independent visibility, bounds, JSON and projection for six plots',()=>{
 const scene=newScene3D();const colors=['#110000','#220000','#330000','#440000','#550000','#660000'];
 for(let i=0;i<6;i++){const p=add3DPlot(scene,'surface3d',[String(i/2)],{xMin:-10+i,xMax:4+i,yMin:-4,yMax:4,zMin:-4,zMax:4});p.color=colors[i];}
 assert.equal(scene.plots.filter(p=>!p.hidden).length,6);
 assert.equal(scene3DBounds(scene).xMin,-10);assert.equal(scene3DBounds(scene).xMax,9);
 const doc=newDoc();doc.settings.plot3dEnabled=true;doc.scene3d=scene;
 assert.equal(validateDoc(stored(doc)).scene3d.plots.filter(p=>!p.hidden).length,6);
 const check=expected=>{const frame=project3DScene(stored(scene),900,700);assert.equal(frame.limited,false);assert.deepEqual([...new Set(frame.faces.map(f=>f.color))].sort(),expected);assert.ok(finiteProjection(frame));};
 check(colors);scene.plots[0].hidden=true;check(colors.slice(1));scene.plots[0].hidden=false;check(colors);
});

test('Round520: all 80 stored planes can be visible under the resource budgets',()=>{
 const scene=newScene3D();scene.options.detail=8;
 for(let i=0;i<80;i++){const p=add3DPlot(scene,'surface3d',[String((i-40)/20)]);p.color='#'+(i+1).toString(16).padStart(6,'0');}
 const frame=project3DScene(scene,900,700);
 assert.equal(frame.limited,false);assert.equal(new Set(frame.faces.map(f=>f.color)).size,80);
 assert.ok(frame.faces.length<=MAX_3D_FACES&&frame.evaluations<=MAX_3D_EVALUATIONS);
 assert.ok(finiteProjection(frame));
 assert.throws(()=>add3DPlot(scene,'surface3d',['0']),/plot limit/);
});

test('Round520: dense vector fields share strokes without hiding later objects',()=>{
 const scene=newScene3D();
 for(let i=0;i<8;i++){const p=add3DPlot(scene,'vector3d',['1','0','0']);p.density=12;p.color='#'+(i+1).toString(16).padStart(6,'0');}
 const before=stored(scene),frame=project3DScene(scene,900,700);
 assert.equal(frame.limited,false);assert.equal(new Set(frame.lines.map(l=>l.color)).size,8);
 assert.ok(frame.lines.length<=MAX_3D_LINES);assert.deepEqual(scene,before);
});

test('Round42: camera union bounds avoids exploding projected polygons with dissimilar 3D plots',()=>{
 const scene=newScene3D();add3DPlot(scene,'surface3d',['sin(x)*cos(y)']);
 const implicit=add3DPlot(scene,'implicit3d',['x^2+y^2+z^2=5']);
 const domain=add3DPlot(scene,'domain3d',['z^2+1']);
 domain.colorMode='contours';scene.options.detail=66;
 const frame=project3DScene(scene,960,710);
 assert.equal(frame.limited,false);assert.ok(frame.faces.length>8000);
 assert.ok(frame.faces.some(f=>f.domainColoring)&&frame.faces.some(f=>!f.domainColoring));
 assert.ok(finiteProjection(frame));
 const coords=frame.faces.flatMap(f=>f.points.flatMap(p=>p.slice(0,2)));
 assert.ok(coords.reduce((m,v)=>Math.max(m,Math.abs(v)),0)<3500,'Camera must not generate sky-high polygons on a mixed domain/surface scene');
 assert.ok(frame.evaluations<=MAX_3D_EVALUATIONS);
 assert.equal(frame.primitives.length,frame.faces.length+frame.lines.length);
 for(const yaw of [-170,-60,30,160]){
  scene.options.yaw=yaw;const revised=project3DScene(scene,960,710);
  assert.ok(finiteProjection(revised)&&revised.faces.length>8000&&!revised.limited);
 }
 scene.plots.reverse();const reversed=project3DScene(scene,960,710);
 assert.equal(reversed.faces.length,frame.faces.length);
 assert.ok(finiteProjection(reversed));
 assert.equal(implicit.hidden,false);
});

test('Round42: 96-detail domain coloring is persisted and exceeds old 44-detail coverage',()=>{
 const scene=newScene3D(),plot=add3DPlot(scene,'domain3d',['z^2+1']);
 scene.options.detail=96;plot.colorMode='contours';
 validate3D(scene);
 const detailed=sample3DPlot(plot,96),old=sample3DPlot(plot,44);
 assert.ok(detailed.faces.length>old.faces.length*3);
 assert.equal(detailed.limited,false);assert.ok(detailed.faces.length>10000);
 assert.ok(detailed.faces.every(f=>/^#[a-f\d]{6}$/i.test(f.color)));
 const frame=project3DScene(scene,1024,768);
 assert.equal(frame.limited,false);assert.ok(frame.faces.length>10000);
 assert.ok(meshCacheStats().estimatedBytes<=meshCacheStats().limitBytes);
 const doc=newDoc();doc.settings.plot3dEnabled=true;doc.scene3d=scene;assert.doesNotThrow(()=>validateDoc(doc));
 const schema=JSON.parse(readFileSync(new URL('../docs/schemas/project-v1.schema.json',import.meta.url)));
 assert.equal(schema.$defs.scene3d.properties.options.properties.detail.maximum,96);
 scene.options.detail=129;assert.throws(()=>validate3D(scene),/Invalid 3D camera/);
});

test('Round42: cancellation, singularities, and adaptive fair allocation remain bounded',()=>{
 const scene=newScene3D();const a=add3DPlot(scene,'implicit3d',['cos(x+y+z)=cos(x)+cos(y)+cos(z)']);
 const b=add3DPlot(scene,'domain3d',['z^2+1']);
 add3DPlot(scene,'surface3d',['sin(x)*cos(y)']);scene.options.detail=96;
 const task=create3DProjectionTask(scene,880,620);
 assert.equal(task.step(0).done,false);task.cancel();assert.equal(task.step(3).result,null);
 const full=project3DScene(scene,880,620);
 assert.ok(full.faces.length>100&&full.faces.length<=MAX_3D_FACES);
 assert.ok(full.evaluations<=MAX_3D_EVALUATIONS);
 assert.ok(full.faces.some(f=>f.domainColoring)&&full.faces.some(f=>!f.domainColoring));
 assert.ok(finiteProjection(full));
 a.hidden=true;b.a='1/(z-z)';const singular=project3DScene(scene,880,620);
 assert.ok(singular.faces.length>100&&!singular.limited);
 assert.ok(meshCacheStats().estimatedBytes<=128*1024*1024);
});
