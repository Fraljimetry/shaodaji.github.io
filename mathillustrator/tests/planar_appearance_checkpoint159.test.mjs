import test from 'node:test';
import assert from 'node:assert/strict';
import {SUPPORTED} from '../src/model.mjs';
import {planarAppearanceApplicable,compatibleObjects} from '../src/selection.mjs';
test('all planar types share single and bulk appearance eligibility',()=>{
 for(const type of SUPPORTED){
  for(const colorRange of [false,true]){
   const o={id:'o',type,colorRange};
   for(const property of ['stroke','fill','width','opacity','pointSize','pointShape','linePattern']){
    assert.equal(compatibleObjects([o],property).length,Number(planarAppearanceApplicable(o,property)),`${type} ${property}`);
    assert.equal(compatibleObjects([{...o,locked:true}],property).length,Number(planarAppearanceApplicable(o,property)));
   }
  }
 }
});
test('diagram node fill is editable while plain text has no geometric width',()=>{
 const node={id:'n',type:'node'},text={id:'t',type:'text'};
 assert.equal(planarAppearanceApplicable(node,'fill'),true);
 assert.equal(planarAppearanceApplicable(text,'width'),false);
 assert.deepEqual(compatibleObjects([node,text],'width'),[node]);
 assert.deepEqual(compatibleObjects([node,text],'fill'),[node]);
});
