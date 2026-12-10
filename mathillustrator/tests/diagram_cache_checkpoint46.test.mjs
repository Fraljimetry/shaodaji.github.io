import test from 'node:test';
import assert from 'node:assert/strict';
import {layoutNodeLabel,nodeLayoutCacheStats} from '../src/diagram_layout.mjs';
test('diagram layout cache is immutable, bounded and deterministic after eviction',()=>{
 const first=layoutNodeLabel('A  B\nC',17);
 assert.throws(()=>first.lines.push('corrupt'),TypeError);
 assert.throws(()=>{first.width=0;},TypeError);
 assert.equal(layoutNodeLabel('A  B\nC',17),first);
 for(let i=0;i<300;i++)layoutNodeLabel(`${i} ${'x '.repeat(400)}`,17);
 assert.ok(nodeLayoutCacheStats().entries<=256);
 const next=layoutNodeLabel('A  B\nC',17);assert.notEqual(next,first);assert.deepEqual(next,first);
});
