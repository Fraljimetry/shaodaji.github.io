import test from 'node:test';
import assert from 'node:assert/strict';
import {translated} from '../src/i18n.mjs';
import {newDoc,command} from '../src/model.mjs';
import {restoreDeletedEntry} from '../src/trash_restore.mjs';
test('restore names the conflicting object and preserves the project',()=>{
 const doc=newDoc(),source=newDoc();command(doc,'A=(0,0)');command(source,'A=(1,2)');const before=JSON.stringify(doc);
 assert.throws(()=>restoreDeletedEntry(doc,{objects:source.objects}),/Restore blocked: A has an ID or name already used/);assert.equal(JSON.stringify(doc),before);
});
test('dynamic recovery and clipboard feedback preserves names in Chinese',()=>{
 assert.equal(translated('Restore blocked: P has an ID or name already used in this project.','zh'),'无法恢复：P 的标识或名称已在此项目中使用。');
 assert.equal(translated('Cannot paste: xk has a different meaning in this project. Check the slider names.','zh'),'无法粘贴：xk 在此项目中的含义不同。请检查滑块名称。');
});
