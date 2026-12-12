import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc} from '../src/model.mjs';
import {add3DPlot} from '../src/plot3d.mjs';
import {submit3DAlgebra as add} from '../src/construction_expression3d.mjs';
import {spatialToolCandidates,spatialToolAccepts,spatialToolArity,resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {readFileSync} from 'node:fs';
const modes=['plotTangent','plotNormal','plotTangentPlane'];
test('spatial differential toolbar uses native one-reference constructions',()=>{
 const d=newDoc(),s=d.scene3d;
 const c=add3DPlot(s,'parametricCurve3d',['t','t','t']);
 const f=add3DPlot(s,'surface3d',['x+y']);
 const p=add(d,`P=PointOnPlot(${c.id},1)`),q=add(d,`Q=PointOnPlot(${f.id},1,1)`);
 for(const [mode,good,bad] of [[modes[0],p,q],[modes[1],q,p],[modes[2],q,p]]){
  assert.equal(spatialToolArity(mode),1);assert.equal(spatialToolAccepts(mode,[],'pointOnPlot'),true);assert.equal(spatialToolAccepts(mode,[],'point'),false);
  assert.deepEqual(spatialToolCandidates(s.geometry,mode,[bad.id],undefined,{},s.plots),[]);
  const tool=mode==='plotNormal'?'normalPlane':mode==='plotTangentPlane'?'tangentPlane':mode;
  const [o]=spatialToolCandidates(s.geometry,tool,[good.id],undefined,{},s.plots);assert.equal(o.type,mode);assert.deepEqual(o.refs,[good.id]);s.geometry.push(o);
  assert.ok(resolveGeometry3D(s.geometry,{},null,s.plots).get(o.id));
 }
 assert.doesNotThrow(()=>validateDoc(JSON.parse(JSON.stringify(d))));
 assert.equal(spatialToolArity('normalPlane'),2);assert.equal(spatialToolArity('tangentPlane'),2);
});
test('all differential tools are registered and have options',()=>{
 const app=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8'),html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
 for(const mode of ['plotTangent','normalPlane','tangentPlane']){assert.match(app,new RegExp(`spatial:\\[[^\\]]*'${mode}'`));assert.match(html,new RegExp(`<option value="${mode}">`));}
 for(const mode of ['plotNormal','plotTangentPlane'])assert.doesNotMatch(app.match(/const geometryRegistry=\[([\s\S]*?)\n\];/)[1],new RegExp(`spatial:\\[[^\\]]*'${mode}'`));
});
