import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newDoc,validateDoc} from '../src/model.mjs';
import {add3DPlot,validate3D} from '../src/plot3d.mjs';
import {submit3DAlgebra} from '../src/construction_expression3d.mjs';
import {GEOMETRY3D_TYPES,resolveGeometry3D} from '../src/geometry3d_model.mjs';
const defs=JSON.parse(readFileSync(new URL('../docs/schemas/project-v1.schema.json',import.meta.url))).$defs;
test('published spatial project schema includes the existing runtime repertoire and limits',()=>{
 assert.deepEqual(defs.spatialObject.properties.type.enum,GEOMETRY3D_TYPES);
 assert.equal(defs.scene3d.properties.geometry.maxItems,1000);
 assert.equal(defs.scene3d.properties.geometry.items.$ref,'#/$defs/spatialObject');
 assert.equal(defs.scene3d.properties.options.properties.mesh.type,'boolean');
 assert.equal(defs.spatialObject.properties.frameNormal.minItems,3);
 assert.equal(defs.spatialObject.properties.frameNormal.maxItems,3);
 assert.ok(!defs.scene3d.required.includes('geometry'));
});
test('legacy and anchored spatial project roundtrips preserve exact parameters and positions',()=>{
 const d=newDoc();d.settings.plot3dEnabled=true;d.scene3d.geometry=[{id:'a',type:'point',xyz:[0,0,0]},{id:'b',type:'point',xyz:[2,0,0]},{id:'c',type:'point',xyz:[0,2,0]},{id:'p',type:'plane',refs:['a','b','c']},{id:'s',type:'sphere',refs:['a','b']},{id:'r',type:'planeSphereCircle',refs:['p','s']},{id:'old',type:'pointOnObject',refs:['r'],parameters:[.25]},{id:'new',type:'pointOnObject',refs:['r'],parameters:[.25],frameNormal:[0,0,1]}];
 const parsed=validateDoc(JSON.parse(JSON.stringify(d)));assert.deepEqual(parsed.scene3d.geometry,d.scene3d.geometry);
 const r=resolveGeometry3D(parsed.scene3d.geometry);assert.deepEqual(r.get('old'),r.get('new'));
});

test('plots remain expression-defined, not geometric transformation operands',()=>{
 const d=newDoc();d.settings.plot3dEnabled=true;
 const plot=add3DPlot(d.scene3d,'surface3d',['x+y']);
 for(const input of ['A=(0,0,0)','B=(1,0,0)','V=Vector(A,B)'])submit3DAlgebra(d,input);
 const before=JSON.stringify(d);
 for(const source of [`Translate(${plot.id},V)`,`Translate("${plot.name}",V)`]){
  assert.throws(()=>submit3DAlgebra(d,source));assert.equal(JSON.stringify(d),before);
 }
 const schema=defs.scene3d.properties.plots.items;
 assert.equal(schema.additionalProperties,false);assert.ok(!Object.hasOwn(schema.properties,'plotTransforms'));
 const altered=structuredClone(d.scene3d);altered.plots[0].plotTransforms=[{type:'translatedPoint',parent:{a:[0,0,0],b:[1,0,0]}}];
 assert.throws(()=>validate3D(altered),/Unexpected 3D plot properties/);
 assert.equal(JSON.stringify(d),before);validateDoc(d);
});
