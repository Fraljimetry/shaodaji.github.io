import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialLockedIds,spatialTranslationPlan,spatialGroupTranslationPlan,spatialTranslatedPoints} from '../src/spatial_interaction.mjs';
import {validateGeometry3D} from '../src/geometry3d_model.mjs';
const point=(id,xyz)=>({id,type:'point',xyz});
const scene=()=>[point('a',[0,0,0]),point('b',[2,1,0]),{id:'s',type:'segment',refs:['a','b']}];
test('lock schema and inherited locks',()=>{const o=scene();o[0].locked=true;validateGeometry3D(o);assert.deepEqual([...spatialLockedIds(o)],['a','s']);o[0].locked='true';assert.throws(()=>validateGeometry3D(o));});
test('rigid translation preserves differences and does not mutate source',()=>{const o=scene(),p=spatialTranslationPlan(o,'s');assert.deepEqual([...spatialTranslatedPoints(p,[3,-2,0])],[['a',[3,-2,0]],['b',[5,-1,0]]]);assert.deepEqual(o[0].xyz,[0,0,0]);});
test('locked target or defining point prevents whole drag',()=>{for(const i of [0,2]){const o=scene();o[i].locked=true;assert.equal(spatialTranslationPlan(o,'s'),null);}});
test('formula and derived references are not rewritten',()=>{const o=scene();delete o[0].xyz;o[0].xyzExpr=['t','0','0'];assert.equal(spatialTranslationPlan(o,'s'),null);assert.deepEqual([...spatialLockedIds(o,[{name:'t',locked:true}])],['a','s']);});
test('invalid translation is rejected atomically',()=>{const p=spatialTranslationPlan(scene(),'s');assert.equal(spatialTranslatedPoints(p,[999999999,0,0]),null);});

test('group translation deduplicates shared points',()=>{const o=scene();const p=spatialGroupTranslationPlan(o,['a','s','b']);assert.equal(p.size,2);assert.deepEqual([...spatialTranslatedPoints(p,[1,2,3])],[['a',[1,2,3]],['b',[3,3,3]]]);});
test('group movement rejects any locked or nonmovable member',()=>{const o=scene();o[1].locked=true;assert.equal(spatialGroupTranslationPlan(o,['a','b']),null);delete o[1].locked;o.push({id:'m',type:'midpoint',refs:['a','b']});assert.equal(spatialGroupTranslationPlan(o,['a','m']),null);assert.equal(spatialGroupTranslationPlan(o,[]),null);});
