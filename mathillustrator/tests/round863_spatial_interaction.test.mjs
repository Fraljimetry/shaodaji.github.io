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

import {spatialSelectionKey,spatialSelectionInventory,spatialDeletionPlan} from '../src/spatial_interaction.mjs';
const key=spatialSelectionKey;
const mixedDoc=()=>({objects:[],scene3d:{geometry:[{id:'a',type:'point'},{id:'b',type:'segment',refs:['a']}],plots:[{id:'a'}]},algebra:{sliders:[{name:'a'}]}});
test('typed identities distinguish colliding IDs and retain native ID types',()=>{
 const d=mixedDoc();assert.equal(spatialSelectionInventory(d).size,4);assert.notEqual(key('plot',1),key('plot','1'));assert.throws(()=>key('unknown','a'));
});
test('mixed deletion preflight includes descendants and is pure',()=>{
 const d=mixedDoc(),before=JSON.stringify(d),p=spatialDeletionPlan(d,[key('geometry','a'),key('plot','a'),key('geometry','a')]);assert.deepEqual([...p.geometry],['a','b']);assert.deepEqual([...p.plots],['a']);assert.equal(JSON.stringify(d),before);
});
test('one locked or stale member blocks the entire preflight',()=>{
 const d=mixedDoc();d.scene3d.geometry[1].locked=true;assert.equal(spatialDeletionPlan(d,[key('geometry','a'),key('plot','a')]),null);assert.equal(spatialDeletionPlan(d,[key('plot','missing')]),null);d.scene3d.plots[0].locked=true;assert.equal(spatialDeletionPlan(d,[key('plot','a')]),null);
});
test('independent spatial plots do not block slider deletion, formula geometry does',()=>{
 const d=mixedDoc();assert.deepEqual([...spatialDeletionPlan(d,[key('slider','a')]).sliders],['a']);d.scene3d.geometry[0].xyzExpr=['a','0','0'];assert.equal(spatialDeletionPlan(d,[key('slider','a')]),null);delete d.scene3d.geometry[0].xyzExpr;assert.deepEqual([...spatialDeletionPlan(d,[key('slider','a')]).sliders],['a']);
});

import {spatialSelectionTransition} from '../src/spatial_interaction.mjs';
test('selection transitions preserve typed identity and activation order',()=>{
 const d=mixedDoc(),g=key('geometry','a'),p=key('plot','a'),s=key('slider','a');
 assert.deepEqual(spatialSelectionTransition(d,[g],p,'toggle'),[g,p]);
 assert.deepEqual(spatialSelectionTransition(d,[g,p,s],p,'toggle'),[g,s]);
 assert.deepEqual(spatialSelectionTransition(d,[g,p],s),[s]);
 assert.deepEqual(spatialSelectionTransition(d,[g,p],null,'clear'),[]);
});
test('selection transitions discard stale entries and reject stale targets',()=>{
 const d=mixedDoc(),g=key('geometry','a'),p=key('plot','a');d.scene3d.plots=[];
 assert.deepEqual(spatialSelectionTransition(d,[g,g,p],p,'toggle'),[g]);
});

import {parse3D} from '../src/plot3d.mjs';
test('spatial plot parsers do not accept shared slider variables',()=>{
 for(const p of [{kind:'surface3d',a:'x+qSlider'},{kind:'parametric3d',a:'u',b:'v',c:'qSlider'},{kind:'implicit3d',a:'x+y+z=qSlider'},{kind:'vector3d',a:'x',b:'y',c:'qSlider'},{kind:'domain3d',a:'z+qSlider'}])assert.throws(()=>parse3D(p));
});
