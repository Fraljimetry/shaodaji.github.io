import test from 'node:test';
import assert from 'node:assert/strict';
import {toggleIds,windowSelection,commonValue,compatibleObjects} from '../src/selection.mjs';
test('Ctrl/Shift selection toggles without modifying existing ids',()=>{
 const original=new Set(['o1','o2']);const plus=toggleIds(original,'o3');
 assert.deepEqual([...plus],['o1','o2','o3']);
 assert.deepEqual([...toggleIds(plus,'o2')],['o1','o3']);
 assert.deepEqual([...original],['o1','o2']);
 assert.deepEqual([...toggleIds(plus,null)],[...plus]);
});
test('window and crossing selections differ and malformed bounds fail closed',()=>{
 const bounds=[['a',{left:10,top:10,right:20,bottom:20}],['b',{left:25,top:25,right:65,bottom:65}],['c',{left:NaN,top:10,right:11,bottom:12}],['d',null]];
 assert.deepEqual(windowSelection(bounds,[0,0],[40,40]),['a']);
 assert.deepEqual(windowSelection(bounds,[40,40],[0,0]),['a','b']);
 assert.deepEqual(windowSelection(bounds,[0,0],[2,60]),[]);
 assert.deepEqual(windowSelection(bounds,[0,0],[40,2]),[]);
});
test('bulk styles include locked objects and fill/point categories',()=>{
 const objects=[{id:'a',type:'point',style:{stroke:'#fff',width:2}},{id:'b',type:'rectangle',style:{stroke:'#fff',width:2,fill:'#000'}},{id:'c',type:'node',locked:true,style:{stroke:'#000',fill:'#aaa'}}];
 assert.deepEqual(compatibleObjects(objects,'stroke').map(o=>o.id),['a','b','c']);
 assert.deepEqual(compatibleObjects(objects,'fill').map(o=>o.id),['b','c']);
 assert.deepEqual(compatibleObjects(objects,'pointSize').map(o=>o.id),['a']);
 assert.equal(commonValue(objects.slice(0,2),'stroke'),'#fff');
 assert.equal(commonValue(objects,'stroke'),null);
});

test('bulk appearance follows semantic point and closed shape roles',()=>{
 const objects=[{id:'p',type:'point'},{id:'q',type:'transformCopy',refs:['p']},{id:'c',type:'circle'},{id:'d',type:'transformCopy',refs:['c']},{id:'s',type:'spline',closed:true},{id:'b',type:'bezier',closed:false},{id:'f',type:'freehand',curveShape:'ellipse'},{id:'x',type:'transformCopy',refs:['x']}];
 const lookup=id=>objects.find(o=>o.id===id);
 assert.deepEqual(compatibleObjects(objects,'fill',lookup).map(o=>o.id),['c','d','s','f']);
 assert.deepEqual(compatibleObjects(objects,'pointSize',lookup).map(o=>o.id),['p','q']);
 assert.deepEqual(compatibleObjects(objects,'width',lookup).map(o=>o.id),['c','d','s','b','f','x']);
});

test('inherited lock IDs do not prevent planar bulk appearance',()=>{
 const objects=[{id:'a',type:'circle'},{id:'b',type:'point'},{id:'c',type:'rectangle'}],locked=new Set(['a','b']);
 for(const property of ['stroke','fill','opacity','width'])assert.deepEqual(compatibleObjects(objects,property,()=>null,locked),compatibleObjects(objects,property));
 assert.deepEqual(compatibleObjects(objects,'pointSize',()=>null,locked),[objects[1]]);
 assert.equal(objects[0].locked,undefined,'capability filtering must not set explicit lock flags');
});

 test('bulk point and line choices use individual planar applicability',()=>{
 const objects=[{id:'p',type:'point'},{id:'q',type:'transformCopy',refs:['p']},{id:'l',type:'segment'},{id:'f',type:'freehand'},{id:'i',type:'implicit',colorRange:true},{id:'r',type:'implicit',colorRange:false},{id:'v',type:'vectorField'},{id:'n',type:'node'},{id:'t',type:'text'},{id:'m',type:'morphism'},{id:'x',type:'segment',locked:true}];
 const lookup=id=>objects.find(o=>o.id===id);
 assert.deepEqual(compatibleObjects(objects,'pointShape',lookup).map(o=>o.id),['p','q']);
 assert.deepEqual(compatibleObjects(objects,'linePattern',lookup).map(o=>o.id),['l','r','v','x']);
 });

import {invertedEditorSelection,spatialSelectionKey} from '../src/spatial_interaction.mjs';
test('invert selection respects dimension and typed identities without changing the document',()=>{
 const doc={objects:[{id:1},{id:2,locked:true}],scene3d:{geometry:[{id:1}],plots:[{id:1},{id:2}]},algebra:{sliders:[{name:'1'}]}};
 const before=JSON.stringify(doc),key=spatialSelectionKey;
 const select=[key('geometry',1),key('slider','1'),key('geometry',99)];
 const identities=entries=>entries.map(e=>key(e.kind,e.id));
 assert.deepEqual(identities(invertedEditorSelection(doc,2,select)),[key('geometry',2)]);
 assert.deepEqual(identities(invertedEditorSelection(doc,3,select)),[key('plot',1),key('plot',2)]);
 const all=identities(invertedEditorSelection(doc,3,[]));
 assert.equal(all.length,4);assert.deepEqual(invertedEditorSelection(doc,3,all),[]);
 assert.equal(JSON.stringify(doc),before);
});
