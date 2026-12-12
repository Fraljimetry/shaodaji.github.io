import test from 'node:test';
import assert from 'node:assert/strict';
import {GEOMETRY3D_TYPES} from '../src/geometry3d_model.mjs';
import {spatialAppearanceApplicable,spatialCompatibleObjects} from '../src/selection.mjs';
const points=new Set('point midpoint triangleCenter pointOnObject pointOnPlot linePlotIntersection perpendicularFoot lineIntersection linePlaneIntersection lineSphereIntersection lineCircleIntersection translatedPoint reflectedPoint rotatedPoint dilatedPoint axialReflection pointReflection circleCircleIntersection'.split(' '));
const labels=new Set('surfaceAreaMeasurement volumeMeasurement dihedralAngleMeasurement linePlaneAngleMeasurement'.split(' '));
test('all spatial types distinguish point, line and label-only appearance in single and bulk contexts',()=>{
 for(const type of GEOMETRY3D_TYPES){
  const item={type,family:'geometry',locked:false};
  for(const [property,expected] of Object.entries({pointSize:points.has(type),pointShape:points.has(type),width:!points.has(type)&&!labels.has(type),linePattern:!points.has(type)&&!labels.has(type),stroke:true,opacity:true})){
   assert.equal(spatialAppearanceApplicable(type,property),expected,`${type}: ${property}`);
   assert.equal(spatialCompatibleObjects([item],property).length,Number(expected),`${type}: bulk ${property}`);
   assert.equal(spatialCompatibleObjects([{...item,locked:true}],property).length,0);
  }
 }
});
test('mixed spatial selection excludes nonvisual sliders and label-only widths',()=>{
 const items=[{family:'geometry',type:'volumeMeasurement'},{family:'geometry',type:'distanceMeasurement'},{family:'slider'},{family:'plot',solidEnabled:false,widthMax:12},{family:'plot',solidEnabled:true,locked:true}];
 assert.deepEqual(spatialCompatibleObjects(items,'width'),[items[1],items[3]]);
 assert.deepEqual(spatialCompatibleObjects(items,'stroke'),items.slice(0,2));
 assert.deepEqual(spatialCompatibleObjects(items,'opacity'),[items[0],items[1],items[3]]);
});

test('every spatial family has explicit fill applicability and lock-safe bulk filtering',()=>{
 const fill=new Set('triangle polygon plane circle sphere planeSphereCircle sphereSphereCircle circumsphere parallelPlane perpendicularPlane tangentPlane plotTangentPlane plotSectionCircle bisectorPlane tetrahedron cuboid prism pyramid cylinder cone polytope regularSolid crossSection'.split(' '));
 const items=GEOMETRY3D_TYPES.map(type=>({type,family:'geometry'}));
 assert.deepEqual(spatialCompatibleObjects(items,'fill').map(o=>o.type).sort(),[...fill].sort());
 for(const item of items){
  assert.equal(spatialAppearanceApplicable(item.type,'fill'),fill.has(item.type),item.type);
  assert.deepEqual(spatialCompatibleObjects([{...item,locked:true}],'fill'),[]);
 }
});

test('appearance transfer filters unsupported and locked targets without copying definitions',async()=>{
 const {appearanceTransfer}=await import('../src/selection.mjs');
 const source={stroke:'#123456',opacity:.4,width:7,pointSize:9,fill:'#ffffff',fillEnabled:false};
 const target={values:{stroke:'#000000',opacity:1,width:1},widthMax:5};
 assert.deepEqual(appearanceTransfer(source,target),{stroke:'#123456',opacity:.4});
 assert.deepEqual(appearanceTransfer(source,{...target,locked:true}),{});
 assert.deepEqual(appearanceTransfer(source,{values:{fill:'red',fillEnabled:true}}),{fill:'#ffffff',fillEnabled:false});
 assert.equal(source.width,7);
});
