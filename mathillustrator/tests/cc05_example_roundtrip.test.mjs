import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
import {validateDoc} from '../src/model.mjs';
const examples=new URL('../examples/',import.meta.url);
const files=readdirSync(examples).filter(name=>name.endsWith('.json')).sort();
assert.ok(files.length>0,'Packaged project fixtures are missing');
for(const name of files)test(`Packaged project round-trip: ${name}`,()=>{
 const raw=JSON.parse(readFileSync(new URL(name,examples),'utf8'));
 const before=JSON.stringify(raw);
 const normalized=validateDoc(raw);
 assert.equal(JSON.stringify(raw),before,'Import mutated its input');
 assert.deepEqual(validateDoc(JSON.parse(JSON.stringify(normalized))),normalized);
});
