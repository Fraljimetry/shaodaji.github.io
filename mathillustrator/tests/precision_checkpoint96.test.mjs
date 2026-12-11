import test from 'node:test';
import assert from 'node:assert/strict';
import {focalEllipseParameters as ellipse} from '../src/numeric_geometry.mjs';
const near=(a,b)=>assert.ok(Math.abs(a/b-1)<1e-13,`${a} != ${b}`);
test('ellipse semimajor axis survives overflowing sum of focal distances',()=>{
 const e=ellipse([[-1e307,0],[1e307,0],[0,1e308]]);
 assert.ok(e);near(e.rx,Math.hypot(1e307,1e308));near(e.ry,1e308);
});
test('ellipse center survives overflowing focal coordinate sum',()=>{
 const e=ellipse([[1e308,0],[1.2e308,0],[1.1e308,2e307]]);
 assert.ok(e);near(e.cx,1.1e308);near(e.ry,2e307);
});
test('ellipse survives overflowing focal separation and individual distance',()=>{
 const e=ellipse([[-1e308,0],[1e308,0],[9e307,2e307]]);
 assert.ok(e); near(e.rx,Math.hypot(.1e308,2e307)/2+Math.hypot(.95e308,1e307)); assert.equal(e.angle,0);
});
