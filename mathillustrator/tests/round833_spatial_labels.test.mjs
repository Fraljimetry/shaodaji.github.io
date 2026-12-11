import test from 'node:test';
import assert from 'node:assert/strict';
import {validateGeometry3D,resolveGeometry3D} from '../src/geometry3d_model.mjs';
const point={id:'a',type:'point',name:'A',xyz:[1,2,3]};
test('spatial labels preserve mathematical identity and legacy visibility',()=>{
 for(const extra of [{},{showLabel:false},{pointLabel:'',pointLabelMode:'plain'},{pointLabel:'A_1',pointLabelMode:'latex'}]){
  const objects=JSON.parse(JSON.stringify([{...point,...extra}]));validateGeometry3D(objects);assert.deepEqual(resolveGeometry3D(objects).get('a').xyz,[1,2,3]);
 }
});
test('invalid spatial label storage is rejected',()=>{
 for(const extra of [{pointLabel:1},{pointLabelMode:'html'},{pointLabel:'x'.repeat(1001)},{pointLabel:'\u0000'}])assert.throws(()=>validateGeometry3D([{...point,...extra}]));
});
import {newDoc,validateDoc} from '../src/model.mjs';
import {captureSpatialSelection,pasteSpatialSelection} from '../src/spatial_clipboard.mjs';
import {createDocumentHistory} from '../src/document_history.mjs';
test('display labels survive dependency clipboard, serialization and history',()=>{
 const d=newDoc();d.scene3d.geometry=[{...point,pointLabel:'A_1',pointLabelMode:'latex'},{id:'b',type:'point',xyz:[2,3,4]},{id:'l',type:'segment',refs:['a','b'],displayLabel:'\\ell',displayLabelMode:'latex'}];
 validateDoc(d);const before=JSON.stringify(d),history=createDocumentHistory();history.record(before,[]);
 const [id]=pasteSpatialSelection(d,captureSpatialSelection(d,['l']));const line=d.scene3d.geometry.find(o=>o.id===id);assert.equal(line.displayLabel,'\\ell');assert.equal(line.displayLabelMode,'latex');assert.equal(d.scene3d.geometry.find(o=>o.id===line.refs[0]).pointLabel,'A_1');
 const after=JSON.stringify(d);validateDoc(JSON.parse(after));assert.equal(JSON.stringify(history.undo(after,[],JSON.parse).document),before);assert.equal(JSON.stringify(history.redo(before,[],JSON.parse).document),after);
});
test('custom measurement labels preserve live measurement and legacy visibility',()=>{
 const b={id:'b',type:'point',xyz:[4,2,3]};
 for(const extra of [{},{showLabel:false},{displayLabel:'',displayLabelMode:'plain'},{displayLabel:'d_1',displayLabelMode:'latex'}]){
  const objects=[point,b,{id:'m',type:'distanceMeasurement',refs:['a','b'],...extra}];
  validateGeometry3D(objects);assert.equal(resolveGeometry3D(objects).get('m').value,3);
 }
});
test('manual spatial label offsets are bounded and preserved by clipboard',()=>{
 const d=newDoc();d.scene3d.geometry=[{...point,labelOffset:[20,-30]}];
 validateDoc(d);const [id]=pasteSpatialSelection(d,captureSpatialSelection(d,['a']));assert.deepEqual(d.scene3d.geometry.find(o=>o.id===id).labelOffset,[20,-30]);
 for(const labelOffset of [[301,0],[0,Infinity],[0],null,['1',2]])assert.throws(()=>validateGeometry3D([{...point,labelOffset}]));
});

test('global label visibility is optional for legacy spatial documents and independently validated',()=>{
 const d=newDoc();assert.equal(d.settings.showLabels,true);assert.equal(d.scene3d.options.showLabels,true);
 d.settings.showLabels=false;assert.equal(validateDoc(d).scene3d.options.showLabels,true);
 d.scene3d.options.showLabels=false;assert.equal(validateDoc(JSON.parse(JSON.stringify(d))).scene3d.options.showLabels,false);
 delete d.scene3d.options.showLabels;assert.notEqual(validateDoc(d).scene3d.options.showLabels,false);
 d.scene3d.options.showLabels='false';assert.throws(()=>validateDoc(d));
});
