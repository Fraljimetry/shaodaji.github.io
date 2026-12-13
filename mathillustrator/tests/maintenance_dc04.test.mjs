import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {translated} from '../src/i18n.mjs';
const app=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
for(const msg of ['Set Raster width to 0 to choose Resolution.','Choose Content under Image bounds to enable Crop padding.','Choose a finite Canvas size to enable Page bounds.'])test(msg,()=>{assert.ok(app.includes(`'${msg}'`));assert.equal(translated(msg,'en'),msg);assert.notEqual(translated(msg,'zh'),msg);});
test('derived edge identifies its owner and localizes without altering its name',()=>{assert.ok(app.includes('const owner=get(doc,o.edgeOf)'));assert.ok(app.includes('algebraInput.title=translated(reason,uiPrefs.language)'));const msg='This edge belongs to P_1. Edit that object to change the edge.';assert.equal(translated(msg,'zh'),'此边属于 P_1。请编辑该对象以修改此边。');});
test('fill editing distinguishes a missing selection from a locked object',()=>{assert.ok(app.includes("if(!live)throw Error('The selection has changed. Select the objects again.');\n   if(objectEffectivelyLocked(o.id))throw Error(lockExplanation(live,false));"));assert.notEqual(translated('The selection has changed. Select the objects again.','zh'),'The selection has changed. Select the objects again.');});
