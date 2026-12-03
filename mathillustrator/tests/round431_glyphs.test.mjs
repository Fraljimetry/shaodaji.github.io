import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const s=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
test('approved implicit figure eight',()=>assert.ok(s.includes(`implicit:'<path d="M12 12C-2 -5 -2 29 12 12C26 -5 26 29 12 12Z"/>'`)));
test('approved outward radial vectors',()=>{
 const v=s.match(/^ vectorField:'(.*)',/m)[1];
 const arrows=[...v.matchAll(/translate\((\d+) (\d+)\) rotate\((-?\d+)\)/g)].map(m=>m.slice(1).map(Number));
 assert.equal(arrows.length,8);
 for(const [x,y,a] of arrows){assert.ok((x-12)*Math.cos(a*Math.PI/180)+(y-12)*Math.sin(a*Math.PI/180)>0);}
});
test('perpendicular foot centered',()=>assert.ok(s.includes(`glyph.perpendicularFoot='<path d="M3 19H21M12 3V19M12 15H16V19"/><circle cx="12" cy="3" r="2"`)));
