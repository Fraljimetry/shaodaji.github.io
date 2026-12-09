import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
const glyph=vm.runInNewContext(source.slice(source.indexOf('const glyph={'),source.indexOf('const spatialGlyphAliases='))+'\nJSON.parse(JSON.stringify(glyph));');
test('Slider has an uninterrupted hollow handle and split track',()=>{
 assert.equal(glyph.slider,'<path d="M3 12H7M13 12H21"/><circle cx="10" cy="12" r="3" fill="none"/>');
});
