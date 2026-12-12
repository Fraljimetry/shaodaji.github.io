import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
test('inversion glyph has two widely spaced mathematically inverse points and no center marker',()=>{
 assert.match(source,/const inversionGlyphCenter=\[8\.5,12\], inversionGlyphFar=\[21\.3,12\]/);
 assert.match(source,/glyph\.circleInversion=glyphCrossSectionCircle\(\.\.\.inversionGlyphCenter,8\)/);
 const c=[8.5,12], far=[21.3,12],R=8,d2=(far[0]-c[0])**2+(far[1]-c[1])**2;
 const near=c.map((v,i)=>v+R**2/d2*(far[i]-v));
 const nd=Math.hypot(near[0]-c[0],near[1]-c[1]),fd=Math.sqrt(d2);
 assert.ok(Math.abs(nd*fd-R*R)<1e-9);
 assert.ok(nd<R && fd>R);
 assert.ok(Math.hypot(near[0]-far[0],near[1]-far[1])-2.8-2.8>=2.2-1e-9);
 assert.ok(far.every(v=>v+2.8<=25.5));
 assert.ok(c.every(v=>v-R>=0));
 assert.doesNotMatch(source,/glyph\.circleInversion=[^;]+glyphDots\(\[\[8\.5,12\]/);
});

test('inversion uses canonical markers with the exterior marker faded',()=>{
 assert.match(source,/const GLYPH_POINT_RADIUS=2\.8/);
 assert.match(source,/replace\(glyphDot\(\.\.\.inversionGlyphFar\),glyphDot\(\.\.\.inversionGlyphFar\)\.replace/);
 assert.doesNotMatch(source,/inversionInteriorDot/);
});
