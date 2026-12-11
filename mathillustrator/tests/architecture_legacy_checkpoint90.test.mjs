import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
import {clone as modelClone,newDoc,validateDoc,upgradeRecoveredLegacyPalette,addPoint,append} from '../src/model.mjs';
import {clone} from '../src/project_snapshot.mjs';
import {add,sub,dot,cross,norm} from '../src/spatial_vector.mjs';
test('shared spatial arithmetic preserves operand order and IEEE edge behavior',()=>{
 for(const a of [[1,2,3],[-0,0,-0],[1e-200,-2e-200,3e-200],[1e150,-2e150,3e150]])for(const b of [[4,-5,6],[0,-0,0],[1e-200,2e-200,3e-200]]){
  assert.deepEqual(add(a,b),a.map((v,i)=>v+b[i]));assert.deepEqual(sub(a,b),a.map((v,i)=>v-b[i]));
  assert.equal(dot(a,b),a.reduce((s,v,i)=>s+v*b[i],0));assert.equal(norm(a),Math.hypot(...a));
  assert.deepEqual(cross(a,b),[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]);
 }
});
test('project snapshot API remains compatible and isolated',()=>{
 const value={x:[1,-0,undefined,Infinity],nested:{name:'α',omit:undefined}};
 assert.deepEqual(clone(value),JSON.parse(JSON.stringify(value)));assert.deepEqual(modelClone(value),clone(value));
 const d=newDoc(),copy=clone(d);copy.settings.stroke='#123456';assert.notEqual(d.settings.stroke,copy.settings.stroke);
});
const examples=new URL('../examples/',import.meta.url);
for(const name of readdirSync(examples).filter(n=>n.endsWith('.json'))){
 test(`shipped project roundtrip: ${name}`,()=>{
  const raw=JSON.parse(readFileSync(new URL(name,examples),'utf8')),original=clone(raw),loaded=validateDoc(raw);
  assert.deepEqual(raw,original);assert.deepEqual(validateDoc(clone(loaded)),loaded);
  assert.deepEqual(loaded.objects,raw.objects);assert.equal(loaded.nextId,raw.nextId);
  if(raw.scene3d){assert.deepEqual(loaded.scene3d.geometry,raw.scene3d.geometry);assert.deepEqual(loaded.scene3d.plots,raw.scene3d.plots);}
 });
}
test('legacy rendering settings migrate once and explicit modern settings survive',()=>{
 const d=newDoc();d.scene3d.options.detail=128;d.scene3d.options.lighting=false;delete d.scene3d.options.mesh;
 const loaded=validateDoc(d);assert.equal(loaded.scene3d.options.detail,96);assert.equal(loaded.scene3d.options.mesh,true);assert.equal(loaded.scene3d.options.lighting,true);
 assert.equal(d.scene3d.options.detail,128);assert.equal(d.scene3d.options.lighting,false);assert.equal(d.scene3d.options.mesh,undefined);
 assert.deepEqual(validateDoc(loaded),loaded);loaded.scene3d.options.mesh=false;assert.equal(validateDoc(loaded).scene3d.options.mesh,false);
 d.scene3d.options.detail=129;assert.throws(()=>validateDoc(d));
});
test('legacy palette migration applies to recovered defaults only, never object styles or imports',()=>{
 const d=newDoc();d.settings.stroke='#3657ad';d.settings.fill='#b6c9f9';const point=addPoint(d,[0,0]);point.pointLabelMode='plain';
 const imported=validateDoc(d);assert.equal(imported.settings.stroke,'#3657ad');const recovered=upgradeRecoveredLegacyPalette(clone(imported));
 assert.equal(recovered.settings.stroke,'#000000');assert.equal(recovered.settings.fill,'#000000');assert.deepEqual(recovered.objects,imported.objects);
 assert.deepEqual(upgradeRecoveredLegacyPalette(clone(recovered)),recovered);assert.equal(validateDoc(recovered).objects[0].pointLabelMode,'plain');
 const custom=clone(d);custom.settings.fill='#123456';assert.deepEqual(upgradeRecoveredLegacyPalette(clone(custom)),custom);
});
