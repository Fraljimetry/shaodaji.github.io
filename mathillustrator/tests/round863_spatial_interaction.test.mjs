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

test('multiple slider identities toggle independently and delete atomically',()=>{
 const d=mixedDoc();d.algebra.sliders.push({name:'b'});const a=key('slider','a'),b=key('slider','b'),g=key('geometry','a');
 assert.deepEqual(spatialSelectionTransition(d,[a],b,'toggle'),[a,b]);
 assert.deepEqual(spatialSelectionTransition(d,[a,b,g],a,'toggle'),[b,g]);
 const before=JSON.stringify(d),p=spatialDeletionPlan(d,[a,b,g]);assert.deepEqual([...p.sliders],['a','b']);assert.deepEqual([...p.geometry],['a','b']);assert.equal(JSON.stringify(d),before);
 d.algebra.sliders[1].locked=true;assert.equal(spatialDeletionPlan(d,[a,b]),null);d.algebra.sliders[1].locked=false;
 d.scene3d.geometry[0].xyzExpr=['b','0','0'];assert.equal(spatialDeletionPlan(d,[a,b]),null);
});
test('cross-dimensional deletion respects externally locked planar dependencies',()=>{
 const d=mixedDoc();d.objects=[{id:'p',type:'point',xyExpr:['a','0']},{id:'line',type:'segment',refs:['p','axis']}];
 assert.deepEqual([...spatialDeletionPlan(d,[key('slider','a')]).planar],['p','line']);
 assert.equal(spatialDeletionPlan(d,[key('slider','a')],{externalPlanarLocks:['axis']}),null);
});

import {editorSelectionInventory,planarDeletionPlan} from '../src/spatial_interaction.mjs';
test('typed planar inventory and mixed deletion preflight share cross-dimensional slider guards',()=>{
 const d=mixedDoc();d.algebra.sliders.push({name:'b'});
 d.objects=[{id:'a',type:'point',xyExpr:['a','0']},{id:'b',type:'point',xyExpr:['b','1']},{id:'s',type:'segment',refs:['a','b']},{id:'independent',type:'point'}];
 const inventory=editorSelectionInventory(d,2);assert.equal(inventory.size,6);assert.equal(inventory.get(key('geometry','a')).item,d.objects[0]);assert.equal(inventory.get(key('slider','a')).item,d.algebra.sliders[0]);assert.equal(inventory.has(key('plot','a')),false);
 const keys=[key('slider','a'),key('slider','b'),key('geometry','independent')],before=JSON.stringify(d),p=planarDeletionPlan(d,keys);
 assert.deepEqual([...p.planar].sort(),['a','b','independent','s']);assert.deepEqual([...p.sliders],['a','b']);assert.equal(JSON.stringify(d),before);
 d.objects[2].locked=true;assert.equal(planarDeletionPlan(d,keys),null);delete d.objects[2].locked;
 d.scene3d.geometry[0].xyzExpr=['a','0','0'];assert.equal(planarDeletionPlan(d,keys),null);
 assert.equal(planarDeletionPlan(d,[key('geometry','missing')]),null);
});

test('large group translation visits the dependency graph once and deduplicates shared anchors',()=>{
 const o=[point('a',[0,0,0]),point('b',[1,2,3]),...Array.from({length:900},(_,i)=>({id:`s${i}`,type:'segment',refs:['a','b']}))];
 let reads=0;for(const item of o.slice(2)){const refs=item.refs;Object.defineProperty(item,'refs',{get(){reads++;return refs;}});}
 const ids=o.slice(2).map(x=>x.id),p=spatialGroupTranslationPlan(o,ids);
 assert.deepEqual([...spatialTranslatedPoints(p,[1,1,1])],[['a',[1,1,1]],['b',[2,3,4]]]);
 assert.ok(reads<=2*ids.length,`dependency references read ${reads} times`);
 o[1].locked=true;assert.equal(spatialGroupTranslationPlan(o,ids),null);
});
