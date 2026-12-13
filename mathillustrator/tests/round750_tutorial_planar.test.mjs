import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit2DAlgebra} from '../src/construction_expression.mjs';
const html=readFileSync(new URL('../expression-reference.html',import.meta.url),'utf8');
const geometry=readFileSync(new URL('../geometry-reference.html',import.meta.url),'utf8');
const blocks=[...(geometry+html).matchAll(/<pre><code>(.*?)<\/code><\/pre>/gs)].map(m=>m[1]);
test('Bilingual planar tutorial sequences match',()=>{
 assert.equal(blocks.length,8);
 assert.deepEqual(blocks.slice(0,2),blocks.slice(2,4));
 assert.deepEqual(blocks.slice(4,6),blocks.slice(6,8));
});
for(const start of [0,4])test(`Planar tutorial sequence ${start} executes in order`,()=>{
 const d=newDoc();
 for(const command of blocks.slice(start,start+2).join('\n').split('\n')){
  assert.doesNotThrow(()=>{submit2DAlgebra(d,command);validateDoc(d);},command);
 }
});

test('Workspace clipboard guidance matches supported mixed-slider workflows in both languages',()=>{
 const workspace=readFileSync(new URL('../user-guide.html',import.meta.url),'utf8').match(/<section[^>]*id="workspace"[\s\S]*?<\/section>/)[0];
 assert.match(workspace,/Copy and Duplicate support mixed geometry, plots and explicitly selected sliders/);
 assert.match(workspace,/支持同时复制几何对象、图像和明确选中的滑块/);
 assert.doesNotMatch(workspace,/not a selection containing a slider|包含滑块的组合暂不支持/);
});
