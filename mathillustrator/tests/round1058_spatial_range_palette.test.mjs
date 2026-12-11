import test from 'node:test';
import assert from 'node:assert/strict';
import {newScene3D,add3DPlot,validate3D,project3DScene,rampColor} from '../src/plot3d.mjs';
import {scalarColorRGB} from '../src/plot_modes.mjs';
import {IMPLICIT_COLOR_SCHEMES} from '../src/plot_capabilities.mjs';
import {newDoc,validateDoc} from '../src/model.mjs';
import {captureEditorClipboard,pasteEditorClipboard} from '../src/mixed_clipboard.mjs';
for(const [kind,expr] of [['surface3d',['x+y']],['implicit3d',['x^2+y^2+z^2=1']],['parametric3d',['u','v','u+v']],['parametricCurve3d',['cos(t)','sin(t)','t/3']],['vector3d',['x','y','z']],['domain3d',['z']]])test(kind+' palette, cache and clipboard',()=>{
 const d=newDoc();d.scene3d=newScene3D();const p=add3DPlot(d.scene3d,kind,expr);d.scene3d.options.detail=8;p.colorRange=true;
 const first=project3DScene(d.scene3d,400,400);const colors=r=>[...r.faces,...r.lines].map(q=>q.color);assert.ok(colors(first).length);
 p.rangePalette='grayscale';const second=project3DScene(d.scene3d,400,400);assert.equal(second.evaluations,0);assert.notDeepEqual(colors(first),colors(second));assert.ok(colors(second).every(c=>c.slice(1,3)===c.slice(3,5)&&c.slice(3,5)===c.slice(5,7)));
 validateDoc(d);pasteEditorClipboard(d,captureEditorClipboard(d,3,{plots:[p.id]}));assert.equal(d.scene3d.plots.at(-1).rangePalette,'grayscale');d.scene3d.plots[0].rangePalette='invalid';assert.throws(()=>validate3D(d.scene3d),/Invalid implicit color scheme/);
});
test('all palettes match shared planar scalar mapping',()=>{for(const [mode] of IMPLICIT_COLOR_SCHEMES)for(const value of [-2,0,2])assert.equal(rampColor(value,-2,2,mode),'#'+scalarColorRGB(value,-2,2,mode).map(x=>x.toString(16).padStart(2,'0')).join(''));});
