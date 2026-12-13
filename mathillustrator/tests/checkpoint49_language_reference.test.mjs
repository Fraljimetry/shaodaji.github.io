import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {translated} from '../src/i18n.mjs';
import {parseCurveExpression} from '../src/plot_modes.mjs';
import {parseExpression,newDoc} from '../src/model.mjs';
import {submit2DAlgebra} from '../src/construction_expression.mjs';
import {sliderDependents} from '../src/dependency_graph.mjs';
const html=readFileSync(new URL('../user-guide.html',import.meta.url),'utf8')+readFileSync(new URL('../expression-reference.html',import.meta.url),'utf8')+readFileSync(new URL('../geometry-reference.html',import.meta.url),'utf8');
test('Clipboard notifications localize counts without modifying names',()=>{
 const cases=[['Copied 2 selected object(s) and 3 defining dependency object(s).','已复制 2 个选中对象及 3 个定义依赖对象。'],['Cut 2 selected object(s) and 0 dependent object(s).','已剪切 2 个选中对象及 0 个依赖对象。'],['Duplicated 2 selected object(s) with 3 defining dependency object(s).','已创建副本 2 个选中对象及 3 个定义依赖对象。'],['Pasted 2 selected object(s) with 3 defining dependency object(s) in place.','已原位粘贴 2 个选中对象及 3 个定义依赖对象。'],['Pasted 1 selected object(s) with 0 defining dependency object(s).','已粘贴 1 个选中对象及 0 个定义依赖对象。'],['Pasted using destination sliders: Alpha, beta','已使用目标项目的滑块粘贴：Alpha, beta']];
 for(const [en,zh] of cases){assert.equal(translated(en,'zh'),zh);assert.equal(translated(en,'en'),en);}
});
test('Bilingual guide reflects multi-slider selection and planar deletion closure',()=>{
 for(const phrase of ['geometry, plots and multiple sliders','几何对象、函数图像和多个滑块','also deletes dependent planar constructions','也会删除依赖它的二维构造'])assert.ok(html.includes(phrase),phrase);
 const d=newDoc();for(const command of ['a=Slider(0,5,1,2)','A=(a,0)','B=(0,0)','L=Segment(A,B)'])submit2DAlgebra(d,command);
 const affected=sliderDependents(d,'a');assert.ok(affected.has(d.objects.find(o=>o.name==='A').id));assert.ok(affected.has(d.objects.find(o=>o.name==='L').id));assert.ok(!affected.has(d.objects.find(o=>o.name==='B').id));
});
test('Published real formula examples and case distinctions execute numerically',()=>{
 for(const [source,x,expected] of [['max(x,0)',-2,0],['2pi',0,2*Math.PI],['3x',2,6],['2sin(x)',Math.PI/2,2],['(x+1)(x-1)',3,8],['1/(2*x)',2,.25],['SIN(PI/2)',0,1]])assert.ok(Math.abs(parseExpression(source)(x)-expected)<1e-12,source);
 assert.equal(parseCurveExpression('A+a',['A','a'])({A:2,a:3}),5);
 assert.throws(()=>parseCurveExpression('a',['A']));
 assert.equal(parseCurveExpression('X',['x'])({x:4}),4);
 assert.match(html,/Custom slider names are case-sensitive/);assert.match(html,/自定义滑块名称区分大小写/);
});
