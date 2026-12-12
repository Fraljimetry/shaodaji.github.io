import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
const glyph=vm.runInNewContext(source.slice(source.indexOf('const glyph={'),source.indexOf('const spatialGlyphAliases='))+'\nJSON.parse(JSON.stringify(glyph));');
test('Morphisms glyph rounds both nodes without changing their dimensions or arrow',()=>{
 assert.equal(glyph.morphism,'<rect x="2" y="8.5" width="5" height="7" rx="1.8" stroke-opacity=".35"/><rect x="17" y="8.5" width="5" height="7" rx="1.8" stroke-opacity=".35"/><path d="M9 12H15M12 9l3 3-3 3"/>');
});
