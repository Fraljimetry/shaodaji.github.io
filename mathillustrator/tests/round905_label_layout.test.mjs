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

import {newPointLabel} from '../src/math_labels.mjs';
import {newDoc,addPoint,append,command,validateDoc} from '../src/model.mjs';
test('new point labels are independent of descriptive names and reserve existing labels',()=>{
 const d=newDoc();const a=addPoint(d,[0,0]),b=addPoint(d,[2,0]);
 assert.equal(a.pointLabel,'A');assert.equal(b.pointLabel,'B');assert.notEqual(a.name,a.pointLabel);
 const c=append(d,{type:'midpoint',refs:[a.id,b.id]});assert.equal(c.pointLabel,'C');
 a.name='P';b.name='R';assert.equal(a.pointLabel,'A');
 const q=command(d,'Q=Midpoint(P,R)');assert.equal(q.pointLabel,'Q');
 assert.equal(addPoint(d,[3,4],'Z12').pointLabel,'Z_{12}');
 assert.equal(append(d,{type:'point',xy:[4,4],pointLabel:'',pointLabelMode:'latex'}).pointLabel,'');
 const legacy=JSON.parse(JSON.stringify(d));delete legacy.objects[0].pointLabel;assert.equal(validateDoc(legacy).objects[0].pointLabel,undefined);
 assert.equal(newPointLabel(Array.from({length:26},(_,i)=>({pointLabel:String.fromCharCode(65+i)}))),'A_1');
});

import {newGeometryLabel} from '../src/math_labels.mjs';
import {spatialAutomaticName} from '../src/spatial_naming.mjs';
test('new geometry defaults to unlabeled except points and measurement annotations',()=>{
 const d=newDoc();const a=addPoint(d,[0,0]),b=addPoint(d,[2,0]);
 const l=append(d,{type:'line',refs:[a.id,b.id]});
 assert.equal(l.displayLabel,undefined);assert.equal(l.name,'Line 3');
 assert.equal(append(d,{type:'line',refs:[a.id,b.id]}).displayLabel,undefined);
 assert.equal(a.pointLabel,'A');
 assert.equal(append(d,{type:'distanceMeasurement',refs:[a.id,b.id]}).displayLabel,'d_1');
 assert.equal(append(d,{type:'segment',refs:[a.id,b.id],displayLabel:'custom'}).displayLabel,'custom');
 assert.equal(append(d,{type:'segment',refs:[a.id,b.id],displayLabel:''}).displayLabel,'');
 assert.equal(newGeometryLabel([], 'plane'),'\\Pi_1');
 assert.equal(newGeometryLabel([], 'volumeMeasurement'),'V_1');
 assert.equal(newGeometryLabel([], 'sphere','S12'),'S_{12}');
 assert.equal(newGeometryLabel([], 'function'),undefined);
 assert.equal(spatialAutomaticName('lineIntersection',7,'pascal'),'Intersection 7');
 assert.equal(spatialAutomaticName('linePlaneIntersection',7,'snake'),'intersection 7');
 assert.deepEqual(validateDoc(d),d);
});

test("automatic labels reserve mathematical names and explicit labels",()=>{
 assert.equal(newPointLabel([{name:"A",pointLabel:"Z"},{name:"Point 2",displayLabel:"B"}]),"C");
 assert.equal(newGeometryLabel([{displayLabel:"s_{1}"}],"segment"),"s_2");
});

import {GEOMETRY3D_TYPES,spatialPointType} from '../src/geometry3d_model.mjs';
import {SUPPORTED,POINT_LIKE} from '../src/model.mjs';
test('registered spatial geometry and planar geometry have mathematical label coverage',()=>{
 for(const type of GEOMETRY3D_TYPES)if(!spatialPointType(type))assert.ok(newGeometryLabel([],type),type);
 const exceptions=new Set(['text','node','morphism','function','parametric','implicit','vectorField','domainColoring','transformCopy']);
 for(const type of SUPPORTED)if(!POINT_LIKE.has(type)&&!exceptions.has(type))assert.ok(newGeometryLabel([],type),type);
 assert.equal(newGeometryLabel([], 'tangentCircle'),'\\ell_1');
 assert.equal(newGeometryLabel([], 'normalPlane'),'\\ell_1');
 assert.equal(newGeometryLabel([], 'freehand'),'k_1');
});

test('planar transformation defaults follow point role, retaining explicit labels',()=>{
 const d=newDoc(),a=addPoint(d,[0,0]),b=addPoint(d,[2,0]);
 const copy=(source,transform='rotate',extra={})=>append(d,{type:'transformCopy',refs:[source.id,a.id],transform,amount:1,...extra});
 for(const [type,stem] of [['segment','s'],['arrow','v'],['line','\\ell'],['circle','c'],['ellipse','e']]){
  const source=append(d,{type,refs:[a.id,b.id]});
  const first=copy(source),second=copy(first,'dilate');
  assert.equal(first.displayLabel,undefined);assert.equal(second.displayLabel,undefined);
  assert.equal(copy(source,'rotate',{name:'Image_'+type}).displayLabel,undefined);
  assert.equal(copy(source,'rotate',{displayLabel:stem}).displayLabel,stem);
  assert.equal(copy(source,'rotate',{displayLabel:''}).displayLabel,'');
  assert.equal(copy(source,'rotate',{displayLabelMode:'plain'}).displayLabel,undefined);
  assert.equal(copy(source,'invert').displayLabel,undefined);
 }
 assert.ok(copy(b).pointLabel);assert.equal(copy(b).displayLabel,undefined);
});
test('explicit names survive the legacy named transformation command',()=>{
 const d=newDoc();command(d,'A=(0,0)');command(d,'B=(2,0)');
 command(d,'s=Segment(A,B)');
 const result=command(d,'R=Rotate(s,A,1)');assert.equal(result.name,'R');assert.equal(result.displayLabel,undefined);
});
