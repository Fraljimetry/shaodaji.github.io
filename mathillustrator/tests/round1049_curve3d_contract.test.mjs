import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compileParametricCurve3D,defaultParametricCurve3D} from '../src/parametric_curve3d.mjs';
test('default helix has unit radius and three turns with constant pitch',()=>{
 const p=defaultParametricCurve3D(),f=compileParametricCurve3D(p);
 for(let i=0;i<=48;i++){const t=p.tMax*i/48,[x,y,z]=f(t);assert.ok(Math.abs(x*x+y*y-1)<1e-12);assert.ok(Math.abs(z-(t/3-Math.PI))<1e-12);}
 assert.ok(Math.abs(f(p.tMax)[2]-f(0)[2]-2*Math.PI)<1e-12);
});
test('curve rejects missing coordinates, invalid ranges and unknown variables',()=>{
 const p=defaultParametricCurve3D();for(const patch of [{c:''},{tMin:7,tMax:6},{tMax:Infinity},{a:'u'},{b:'x'}])assert.throws(()=>compileParametricCurve3D({...p,...patch}));
});
test('spatial plotting glyphs have separate registered artwork',()=>{
 const app=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
 for(const kind of ['surface3d','implicit3d','parametric3d','parametricCurve3d'])assert.match(app,new RegExp(kind+":'<"));
 assert.match(app,/PLOT3D_GLYPH_SOURCE=Object.freeze\(\{vector3d:'vectorField',domain3d:'domainColoring'\}\)/);
});
