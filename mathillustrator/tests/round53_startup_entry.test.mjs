import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const app=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
test('published HTML imports the updated entry module rather than an old cached revision',()=>{
 assert.match(html, /src="\.\/src\/app\.mjs\?cut=(?:mi271|mi274|mi275|mi279|round(?:6[3-9]|[7-9]\d|[1-9]\d{2,}))"/);
 assert.doesNotMatch(html, /src="\.\/src\/app\.mjs\?cut=round51u/);
 assert.match(app, /function initialise\(\)/);
 assert.match(app, /populateTools\(\);populateSpatialTools\(\);setupSettings\(\);setupInterface\(\)/);
});
