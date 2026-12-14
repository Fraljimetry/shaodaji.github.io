import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const manifest=JSON.parse(readFileSync(new URL('../release-manifest.json',import.meta.url),'utf8'));
const app=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
test('published HTML imports the updated entry module rather than an old cached revision',()=>{
 assert.match(manifest.release, /^round\d+$/);
 assert.ok(html.includes(`src="./src/app.mjs?cut=${manifest.release}"`));
 assert.match(app, /function initialise\(\)/);
 assert.match(app, /populateTools\(\);populateSpatialTools\(\);setupSettings\(\);setupInterface\(\)/);
});
