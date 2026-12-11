import test from 'node:test';
import assert from 'node:assert/strict';
import {newScene3D,add3DPlot,validate3D,project3DScene} from '../src/plot3d.mjs';
const cases=[['surface3d',['x+y']],['implicit3d',['x^2+y^2+z^2=1']],['parametricCurve3d',['cos(t)','sin(t)','t/3']],['parametric3d',['u','v','0']],['vector3d',['1','0','0']],['domain3d',['z']]];
for(const [kind,expr] of cases)test(kind+' labels and projected ownership',()=>{const s=newScene3D();const p=add3DPlot(s,kind,expr);assert.equal(p.displayLabelMode,'latex');assert.ok(p.displayLabel);const result=project3DScene(s,400,400);const primitives=[...result.faces,...result.lines];assert.ok(primitives.length);assert.ok(primitives.every(f=>f.plotId===p.id));const q=add3DPlot(s,kind,expr);assert.notEqual(q.displayLabel,p.displayLabel);p.displayLabel='';validate3D(s);delete p.displayLabel;delete p.displayLabelMode;validate3D(s);p.displayLabelMode='invalid';assert.throws(()=>validate3D(s));});
