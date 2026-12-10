import test from 'node:test';
import assert from 'node:assert/strict';
import {newScene3D,add3DPlot,scene3DBounds,project3DScene} from '../src/plot3d.mjs';
import {opaquePointOcclusion} from '../src/geometry3d_depth.mjs';
import {layoutPointLabels} from '../src/label_layout.mjs';

test('zero opacity plots consume no sampling or primitive budget while preserving camera bounds',()=>{
 const scene=newScene3D();scene.options.detail=8;
 const surface=add3DPlot(scene,'surface3d',['x+y']);surface.opacity=0;
 const vector=add3DPlot(scene,'vector3d',['1','0','0']);vector.opacity=0;
 const bounds=scene3DBounds(scene),empty=project3DScene(scene,640,480);
 assert.equal(empty.evaluations,0);assert.equal(empty.primitives.length,0);assert.equal(empty.limited,false);assert.equal(empty.cube.length,12);
 assert.deepEqual(scene3DBounds(scene),bounds);
 surface.opacity=.5;vector.opacity=1;scene.options.opacity=.4;
 const visible=project3DScene(scene,640,480);
 assert.ok(visible.faces.length&&visible.lines.length);assert.ok(visible.faces.every(f=>f.opacity===.2));assert.ok(visible.lines.every(l=>l.opacity===.4));
 scene.options.opacity=0;const global=project3DScene(scene,640,480);assert.equal(global.evaluations,0);assert.equal(global.primitives.length,0);assert.deepEqual(global.cube,empty.cube);
 scene.options.opacity=1;assert.ok(project3DScene(scene,640,480).faces.length);
});
test('invalid projected depth cannot poison opaque point or segment occlusion',()=>{
 for(const perspective of [false,true]){
  const face={points:[[0,0,1],[100,0,1],[0,100,1]],opacity:1};
  const invalid=[null,{opacity:1},{...face,points:[[0,0,NaN],[100,0,1],[0,100,1]]},{...face,points:[[0,0,Infinity],[100,0,1],[0,100,1]]}];
  if(perspective)invalid.push({...face,points:[[0,0,3.5],[100,0,1],[0,100,1]]});
  const valid=opaquePointOcclusion([face],200,200,perspective),mixed=opaquePointOcclusion([...invalid,face],200,200,perspective);
  for(const p of [[20,20,0],[20,20,1],[90,90,0],[20,20,NaN],[20,20,Infinity]])assert.equal(mixed(p),valid(p));
  assert.deepEqual(mixed.visibleSegments([0,20,0],[100,20,0]),valid.visibleSegments([0,20,0],[100,20,0]));
  assert.deepEqual(mixed.visibleSegments([0,20,NaN],[100,20,0]),[]);
  assert.equal(mixed([20,20,NaN]),false);
 }
 assert.throws(()=>opaquePointOcclusion([],0,200,false),/viewport/);
});
test('label alignment uses actual glyph bearings and advance, not just ink width',()=>{
 const metrics={width:60,advance:40,left:12,right:48,ascent:14,descent:4};
 for(const [x,y] of [[0,0],[100,0],[0,80],[100,80]]){
  const p=layoutPointLabels([{id:'a',x,y,metrics}],100,80).get('a');
  const origin=p.x-(p.anchor==='end'?metrics.advance:p.anchor==='middle'?metrics.advance/2:0);
  assert.ok(origin-metrics.left>=2-1e-9&&origin+metrics.right<=98+1e-9,JSON.stringify(p));
  assert.ok(p.y-metrics.ascent>=2&&p.y+metrics.descent<=78,JSON.stringify(p));
 }
 const fixed={id:'fixed',x:0,y:0,metrics,fixed:true,preferred:[-5,2,'end']};
 assert.deepEqual(layoutPointLabels([fixed],100,80).get('fixed'),{x:-5,y:2,anchor:'end'});
});
