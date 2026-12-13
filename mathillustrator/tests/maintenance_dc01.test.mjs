import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialSliderDeletionReason,spatialSliderUsers,planarDeletionPlan,spatialSelectionKey} from '../src/spatial_interaction.mjs';
import {translated} from '../src/i18n.mjs';
const doc={objects:[],algebra:{sliders:[{name:'k'},{name:'kk'}]},scene3d:{geometry:[{id:'p',name:'P',xyzExpr:['k','0','0']},{id:'q',name:'Q',radiusExpr:'2*k'},{id:'r',name:'R',fractionExpr:'k/2'},{id:'s',name:'S',transformParameterExpr:'k'},{id:'u',name:'U',xyzExpr:['kk','0','0']},{id:'v',name:'V',refs:['p']}],plots:[]}};
test('direct spatial users are named and deletion remains blocked',()=>{
 const before=JSON.stringify(doc);
 assert.deepEqual(spatialSliderUsers(doc,'k').map(o=>o.name),['P','Q','R','S']);
 const reason=spatialSliderDeletionReason(doc,'k');
 assert.equal(reason,'Cannot delete k — used by 3D objects: P, Q, R, S.');
 assert.equal(translated(reason,'zh'),'无法删除 k，以下三维对象正在使用它：P, Q, R, S。');
 assert.equal(planarDeletionPlan(doc,[spatialSelectionKey('slider','k')]),null);
 assert.equal(JSON.stringify(doc),before);
});
