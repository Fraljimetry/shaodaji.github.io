import test from 'node:test';
import assert from 'node:assert/strict';
import {layoutPointLabels,visibleSegmentLabelAnchor} from '../src/label_layout.mjs';
test('measured spatial labels avoid coincident manual labels',()=>{
 const base={x:200,y:160,metrics:{width:64,ascent:24,descent:12},preferred:[209,150,'start']};
 const entries=[{...base,id:'auto'},{...base,id:'manual',fixed:true}];
 const result=layoutPointLabels(entries,500,400);
 assert.deepEqual(result.get('manual'),{x:209,y:150,anchor:'start'});
 assert.notDeepEqual(result.get('auto'),result.get('manual'));
 assert.deepEqual([...result],[...layoutPointLabels(entries,500,400)]);
});
test('automatic measured labels fit at each viewport corner when possible',()=>{
 for(const [x,y] of [[0,0],[200,0],[0,100],[200,100]]){
  const m={width:140,ascent:40,descent:20};
  const p=layoutPointLabels([{id:'a',x,y,metrics:m}],200,100).get('a');
  const left=p.x-(p.anchor==='end'?m.width:p.anchor==='middle'?m.width/2:0);
  assert.ok(left>=2&&left+m.width<=198&&p.y-m.ascent>=2&&p.y+m.descent<=98,JSON.stringify(p));
 }
});
test('oversized automatic labels maximize visibility without changing size; manual positions remain fixed',()=>{
 const base={x:0,y:0,metrics:{width:300,ascent:80,descent:80},preferred:[-500,-500,'start']};
 const result=layoutPointLabels([{...base,id:'manual',fixed:true},{...base,id:'auto'}],200,100);
 assert.deepEqual(result.get('manual'),{x:-500,y:-500,anchor:'start'});
 const p=result.get('auto'),left=p.x-(p.anchor==='end'?300:p.anchor==='middle'?150:0);
 assert.ok(left<=0&&left+300>=200&&p.y-80<=0&&p.y+80>=100,JSON.stringify(p));
});

test('visible spatial label anchors clip projected segments and reject offscreen points',()=>{
 assert.ok(Math.abs(visibleSegmentLabelAnchor([-900,50],[80,50],200,100)[0]-40)<1e-9);
 assert.deepEqual(visibleSegmentLabelAnchor([100,-100],[100,200],200,100),[100,50]);
 assert.ok(Math.abs(visibleSegmentLabelAnchor([80,50],[-900,50],200,100)[0]-40)<1e-9);
 assert.equal(visibleSegmentLabelAnchor([-20,10],[-1,90],200,100),null);
 assert.equal(visibleSegmentLabelAnchor([201,50],[201,50],200,100),null);
 assert.deepEqual(visibleSegmentLabelAnchor([200,100],[200,100],200,100),[200,100]);
});

import {automaticMathLabel,pointLabelRenderMode} from '../src/math_labels.mjs';
test('automatic mathematical names normalize Greek and multi-character subscripts',()=>{
 for(const [name,tex] of [['A_1','A_1'],['A_12','A_{12}'],['A12','A_{12}'],['α_2','\\alpha_2'],['Γ_i','\\Gamma_i'],['x_ab','x_{ab}']]){
  assert.equal(automaticMathLabel(name),tex);assert.equal(pointLabelRenderMode(name,'latex',true),'latex');
 }
 for(const name of ['Point C','Distance N','alpha','A_{12}','A_','A\\input'])assert.equal(automaticMathLabel(name),null);
 assert.equal(pointLabelRenderMode('α_2','plain',true),'plain');
 assert.equal(pointLabelRenderMode('\\frac{1}{2}','latex',false),'latex');
});
