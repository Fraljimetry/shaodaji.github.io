import test from 'node:test';
import assert from 'node:assert/strict';
import {projectedFaceHit} from '../src/geometry3d_depth.mjs';
test('concave faces reject empty notch and accept interior',()=>{
 const face=[[0,0,1],[8,0,1],[8,8,1],[4,4,1],[0,8,1]];
 assert.deepEqual(projectedFaceHit(face,2,2,false),[2,2,1]);
 assert.equal(projectedFaceHit(face,4,7,false),null);
 assert.equal(projectedFaceHit(face,10,2,false),null);
});
test('perspective depth uses reciprocal eye distance',()=>{
 const face=[[0,0,0],[8,0,2],[0,8,0]];
 const p=projectedFaceHit(face,2,2,true);
 assert.ok(Math.abs(p[2]-(3.5-1/(.75/3.5+.25/1.5)))<1e-12);
 assert.equal(projectedFaceHit([[0,0,0],[4,0,1],[8,0,2]],3,0,false),null);
});
