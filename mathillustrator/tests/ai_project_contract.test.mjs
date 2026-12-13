import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {SUPPORTED,validateDoc,createResolver} from '../src/model.mjs';
import {GEOMETRY3D_TYPES,resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {recalculateAlgebra,scalarValues,SLIDER_PLAY_MODES} from '../src/algebra.mjs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const schema=JSON.parse(read('docs/schemas/project-v1.schema.json'));
const mini=JSON.parse(read('examples/ai-project-minimal.json'));
test('AI reference and bilingual prompt carry current native contracts',()=>{
 const blocks=[...read('docs/reference/ai-project-reference.md').matchAll(/```json\n([\s\S]*?)\n```/g)];
 assert.deepEqual(JSON.parse(blocks[0][1]),mini);assert.deepEqual(JSON.parse(blocks[1][1]),schema);
 assert.deepEqual([...schema.$defs.object.properties.type.enum].sort(),[...SUPPORTED].sort());
 assert.deepEqual(schema.$defs.spatialObject.properties.type.enum,GEOMETRY3D_TYPES);
 assert.deepEqual(schema.$defs.slider.properties.playMode.enum,SLIDER_PLAY_MODES);
 assert.equal(schema.properties.algebra.$ref,'#/$defs/algebra');
 assert.equal(read('user-guide.html').split(JSON.stringify(mini)).length,3);
});
for(const file of ['ai-project-minimal.json','ai-project-reference.json'])test(file+' resolves shared slider in both dimensions and roundtrips',()=>{
 const doc=validateDoc(JSON.parse(read('examples/'+file)));
 for(const value of [0.5,1.5,2,3]){
  doc.algebra.sliders[0].value=value;recalculateAlgebra(doc);validateDoc(doc);
  assert.deepEqual(createResolver(doc).at('o3'),[value,2]);
  assert.deepEqual(resolveGeometry3D(doc.scene3d.geometry,scalarValues(doc),null,doc.scene3d.plots).get('g4').xyz,[0,0,value]);
 }
 const saved=validateDoc(JSON.parse(JSON.stringify(doc)));assert.deepEqual(saved.algebra,doc.algebra);assert.deepEqual(saved.scene3d,doc.scene3d);assert.deepEqual(saved.objects,doc.objects);
});
