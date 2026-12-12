import test from 'node:test';
import assert from 'node:assert/strict';
import {GEOMETRY3D_TYPES,spatialToolArity,spatialRelationArity,spatialIntersectionDispatch,spatialToolAccepts} from '../src/geometry3d_model.mjs';
import {spatialSolidArity} from '../src/geometry3d_solids.mjs';
import {spatialTranslationPlan} from '../src/spatial_interaction.mjs';
import {readFileSync} from 'node:fs';
test('relation dispatch ignores inherited object properties and unknown modes',()=>{
 for(const mode of ['constructor','__proto__','toString','hasOwnProperty','unknown']){
  assert.equal(spatialRelationArity(mode),0);assert.equal(spatialToolArity(mode),0);
  assert.equal(spatialIntersectionDispatch(mode,'line','plane'),null);assert.equal(spatialToolAccepts(mode,[],'point'),false);
 }
});
test('every persisted relation has an eligible reference for each declared role',()=>{
 for(const type of [...GEOMETRY3D_TYPES,'intersectionPoints','intersectionCurve']){
  const arity=spatialToolArity(type);if(!arity)continue;
  const refs=[];
  for(let i=0;i<arity;i++){const next=GEOMETRY3D_TYPES.find(t=>spatialToolAccepts(type,refs,t));assert.ok(next,`${type} role ${i}`);refs.push(next);}
 }
});
test('every registered solid supports rigid motion of its independent anchors, including variable arity',()=>{
 for(const [type,arity] of Object.entries(spatialSolidArity)){
  const points=Array.from({length:arity||4},(_,i)=>({id:`p${i}`,type:'point',xyz:[i===1?1:0,i===2?1:0,i===3?1:0]}));
  const solid={id:'solid',type,refs:points.map(p=>p.id)};
  assert.deepEqual([...spatialTranslationPlan([...points,solid],'solid').keys()],solid.refs,type);
  points[0].locked=true;assert.equal(spatialTranslationPlan([...points,solid],'solid'),null,type);
 }
});
test('every palette relation is classified by the shared model, not a controller list',()=>{
 const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
 assert.match(source,/const spatialRelationTool=mode=>spatialToolArity\(mode\)>0/);
 assert.doesNotMatch(source,/spatialRelationTools=new Set/);
});

test('geometry sections maintain complete three-column groups and measurement order',()=>{
 const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
 const registry=source.match(/const geometryRegistry=\[([\s\S]*?)\n\];/)[1];
 for(const dimension of ['planar','spatial']){
  const sections=[...registry.matchAll(new RegExp(dimension+":\\[([^\\]]+)\\]",'g'))];
  assert.ok(sections.length>=7);
  const ids=[];
  for(const section of sections){const tools=[...section[1].matchAll(/'([^']+)'/g)].map(m=>m[1]);assert.notEqual(tools.length%3,1,tools.join(','));ids.push(...tools);}
  assert.equal(new Set(ids).size,ids.length);
 }
 assert.match(registry,/planar:\['distanceMeasurement','angle','perimeterMeasurement','areaMeasurement','arcLengthMeasurement','slopeMeasurement'\]/);
});
