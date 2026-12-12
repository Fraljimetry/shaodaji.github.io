import test from 'node:test';
import assert from 'node:assert/strict';
import {planarLockSources,lockedObjectIds} from '../src/dependency_graph.mjs';
import {spatialLockSources,spatialLockedIds} from '../src/spatial_interaction.mjs';
import {translated} from '../src/i18n.mjs';
test('planar causes track transitive locks, sliders, axes and renaming',()=>{
 const a={id:'a',name:'A',locked:true}, b={id:'b',refs:['a','axis-x'],xyExpr:['k','0']}, c={id:'c',refs:['b']};
 const doc={objects:[a,b,c],algebra:{sliders:[{name:'k',locked:true}]}};
 assert.deepEqual(new Set(planarLockSources(doc,'c',['axis-x'])),new Set(['A','k','axis-x']));
 a.name='Renamed'; assert.ok(planarLockSources(doc,'c').includes('Renamed'));
 a.locked=false;doc.algebra.sliders[0].locked=false;assert.equal(lockedObjectIds(doc).size,0);assert.deepEqual(planarLockSources(doc,'c'),[]);
});
test('spatial causes identify ancestors and formula sliders',()=>{
 const a={id:'a',name:'A',locked:true},b={id:'b',refs:['a'],xyzExpr:['k','0','0']},c={id:'c',refs:['b']};const sliders=[{name:'k',locked:true}];
 assert.deepEqual(new Set(spatialLockSources([a,b,c],'c',sliders)),new Set(['A','k']));
 assert.ok(spatialLockedIds([a,b,c],sliders).has('c'));a.locked=false;sliders[0].locked=false;assert.deepEqual(spatialLockSources([a,b,c],'c',sliders),[]);
});
test('dynamic Chinese explanations preserve user names',()=>{
 assert.equal(translated('Locked by A, B','zh'),'由以下对象锁定：A, B');
 assert.equal(translated('Unlock A first','zh'),'请先解锁：A');
 assert.equal(translated('Delete · 3 dependent objects','zh'),'删除 · 同时删除 3 个依赖对象');
});
