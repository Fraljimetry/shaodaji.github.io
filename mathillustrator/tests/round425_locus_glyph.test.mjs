import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
const glyph=vm.runInNewContext(source.slice(source.indexOf('const glyph={'),source.indexOf('const spatialGlyphAliases='))+'\nJSON.parse(JSON.stringify(glyph));');
test('Locus uses the approved dashed S trajectory with a single endpoint marker',()=>{
 assert.equal(glyph.locus,'<path d="M4 20C21 20 3 4 20 4" stroke-dasharray="2.5 2"/><circle cx="20" cy="4" r="2.8" fill="currentColor" stroke="none"/>');
});
