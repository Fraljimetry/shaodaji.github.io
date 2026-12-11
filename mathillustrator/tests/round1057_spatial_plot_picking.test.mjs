import test from 'node:test';
import assert from 'node:assert/strict';
import {projectedPlotHits,opaquePointOcclusion} from '../src/geometry3d_depth.mjs';
const face=(plotId,z,opacity=1)=>({plotId,opacity,points:[[0,0,z],[20,0,z],[0,20,z]]});
const line=(plotId,z)=>({plotId,opacity:1,start:[0,5,z],end:[20,5,z],width:2});
test('opaque front plot hides rear surface and stroke',()=>{const faces=[face('front',1),face('rear',0)];const hits=projectedPlotHits(faces,[line('curve',0)],5,5,false,opaquePointOcclusion(faces,30,30,false));assert.deepEqual(hits.map(h=>h.id),['front']);});
test('transparent overlaps retain distinct candidates in depth order',()=>{const faces=[face('rear',0,.5),face('front',1,.5),face('front',1,.5)];assert.deepEqual(projectedPlotHits(faces,[line('vector',2)],5,5,false).map(h=>h.id),['vector','front','rear']);});
test('zero opacity and distant strokes do not pick',()=>{assert.deepEqual(projectedPlotHits([face('hidden',1,0)],[line('far',0)],29,29,false),[]);});
test('perspective depth interpolates reciprocal distance',()=>{const l={...line('curve',0),end:[20,5,2]};const [hit]=projectedPlotHits([], [l],10,5,true);assert.ok(Math.abs(hit.depth-(3.5-1/(.5/3.5+.5/1.5)))<1e-10);});
