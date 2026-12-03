import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc} from '../src/model.mjs';
import {newScene3D,add3DPlot,project3DScene} from '../src/plot3d.mjs';
test('new scenes default to mesh off and preserve explicit saved settings',()=>{
 const doc=newDoc();doc.scene3d=newScene3D();doc.settings.plot3dEnabled=true;
 assert.equal(doc.scene3d.options.mesh,false);
 for(const mesh of [false,true]){doc.scene3d.options.mesh=mesh;assert.equal(validateDoc(JSON.parse(JSON.stringify(doc))).scene3d.options.mesh,mesh);}
 assert.equal(newScene3D().options.mesh,false);
});
test('legacy projects restore lighting and default to visible mesh',()=>{
 const doc=newDoc(); doc.scene3d=newScene3D();doc.settings.plot3dEnabled=true;
 delete doc.scene3d.options.mesh;doc.scene3d.options.lighting=false;
 const loaded=validateDoc(doc);assert.equal(loaded.scene3d.options.lighting,true);assert.equal(loaded.scene3d.options.mesh,true);
 loaded.scene3d.options.mesh=false;assert.equal(validateDoc(loaded).scene3d.options.mesh,false);
 loaded.scene3d.options.mesh='false';assert.throws(()=>validateDoc(loaded));
});
test('mesh toggle does not alter projection, shading or vector geometry',()=>{
 const scene=newScene3D(); add3DPlot(scene,'surface3d',['sin(x)*cos(y)']);add3DPlot(scene,'vector3d',['x','y','z']);
 scene.options.mesh=true;const before=project3DScene(scene,640,480);scene.options.mesh=false;scene.options.lighting=false;
 const after=project3DScene(scene,640,480);
 assert.equal(after.evaluations,0);assert.ok(before.evaluations>0);
 const {evaluations:a,...oldGeometry}=before;const {evaluations:b,...newGeometry}=after;
 assert.deepEqual(newGeometry,oldGeometry);
});
