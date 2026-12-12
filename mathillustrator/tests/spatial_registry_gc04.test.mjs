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
 assert.match(registry,/planar:\['distanceMeasurement','perimeterMeasurement','areaMeasurement','arcLengthMeasurement','slopeMeasurement'\]/);
});

test('expanded planar palette exposes every registered interactive construction exactly once',async()=>{
 const {TOOLS}=await import('../src/model.mjs');
 const {translated}=await import('../src/i18n.mjs');
 const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
 const registry=source.match(/const geometryRegistry=\[([\s\S]*?)\n\];/)[1];
 const ids=[...registry.matchAll(/planar:\[([^\]]+)\]/g)].flatMap(m=>[...m[1].matchAll(/'([^']+)'/g)].map(n=>n[1]));
 const nonGeometry=new Set(['select','pan','slider','text','node','morphism','transformCopy','circleDiameter','circleThrough3','generalIntersection','intersection','circleCircleIntersection','closedSpline','fixedLength','fixedAngle']);
 assert.deepEqual([...new Set(ids)].sort(),[...new Set(TOOLS.filter(t=>!nonGeometry.has(t)))].sort());
 const group=source.match(/'construction-tools':\[(.*)\],\n/)[1];
 const labels=[...group.matchAll(/\['([^']+)','([^']+)'\]/g)];
 assert.deepEqual(labels.map(m=>m[1]).filter(t=>!nonGeometry.has(t)).sort(),[...ids].sort());
 for(const m of labels)assert.notEqual(translated(m[2],'zh'),m[2],m[2]);
 for(const title of ['Lines & vectors','Line constructions','Circles','Conics','Specific intersections'])assert.notEqual(translated(title,'zh'),title);
});

test('spatial palette and selector agree, including explicitly exposed curve tools',async()=>{
 const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
 const registry=source.match(/const geometryRegistry=\[([\s\S]*?)\n\];/)[1];
 const ids=['select','camera',...[...registry.matchAll(/spatial:\[([^\]]+)\]/g)].flatMap(m=>[...m[1].matchAll(/'([^']+)'/g)].map(n=>n[1]))];
 const options=[...html.match(/<select id="geometry3d-tool">([\s\S]*?)<\/select>/)[1].matchAll(/<option value="([^"]+)"/g)].map(m=>m[1]);
 const internal=['circumsphere','closedSpline','lineIntersection','linePlaneIntersection','lineCircleIntersection','lineSphereIntersection','circleCircleIntersection','planeIntersection','planeSphereCircle','sphereSphereCircle','plotSectionSegment','plotSectionCircle','linePlotIntersection','pointOnPlot','plotNormal','plotTangentPlane','reflectedPoint','axialReflection','pointReflection','dihedralAngleMeasurement','linePlaneAngleMeasurement'];
 assert.deepEqual([...ids,...internal].sort(),options.sort());
 for(const id of ['closedSpline','plotSectionSegment','plotSectionCircle'])assert.ok(!ids.includes(id),id);
 assert.match(source,/else if\(\['polygon','polytope','polyline','spline','closedSpline'\]\.includes\(spatialDraft\?\.mode\)\)commitSpatialShape\(\)/);
 assert.match(source,/minimum=draft\?\.mode==='polytope'\?4:draft\?\.mode==='polyline'\?2:3/);
 const {translated}=await import('../src/i18n.mjs');
 for(const label of ['Splines','Plane–plot intersection line','Plane–plot intersection circle'])assert.notEqual(translated(label,'zh'),label);
});
