import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialAutomaticName} from '../src/spatial_naming.mjs';
import {translated} from '../src/i18n.mjs';
test('spatial naming uses concise semantic aliases across conventions',()=>{
 for(const [type,expected] of [['distanceMeasurement','Distance'],['surfaceAreaMeasurement','SurfaceArea'],['arrow','Vector'],['translatedPoint','Translation'],['sphere','Sphere']]){
  assert.equal(spatialAutomaticName(type,1,'pascal'),`${expected} 1`);
  assert.equal(spatialAutomaticName(type,1,'camel'),`${expected[0].toLowerCase()+expected.slice(1)} 1`);
  assert.equal(spatialAutomaticName(type,1,'snake'),`${expected[0].toLowerCase()+expected.slice(1).replace(/[A-Z]/g,c=>'_'+c.toLowerCase())} 1`);
 }
});
test('spatial controls and runtime errors have bilingual entries',()=>{
 for(const message of ['Camera','Linear geometry','Solids','Construction plane','Spatial geometry limit reached.','Delete dependent spatial constructions first.']){
  assert.notEqual(translated(message,'zh'),message);assert.equal(translated(message,'en'),message);
 }
});
