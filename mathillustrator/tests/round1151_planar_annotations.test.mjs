import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,addPoint,append,command,createResolver,validateDoc} from '../src/model.mjs';
import {planarAnnotationMeasurement} from '../src/geometry_measurements.mjs';
import {constructionExpression,applyConstructionExpression} from '../src/construction_expression.mjs';
const scene=()=>{const d=newDoc();const a=addPoint(d,[0,0], 'A'),b=addPoint(d,[4,0],'B'),c=addPoint(d,[4,3],'C');a.name='A';b.name='B';c.name='C';return {d,a,b,c};};
test('five live measurement types round trip and update',()=>{
 const {d,a,b,c}=scene();const poly=append(d,{type:'polygon',name:'T',refs:[a.id,b.id,c.id]});append(d,{type:'segment',name:'S',refs:[a.id,c.id]});
 const items=['Distance(A,C)','Area(T)','Perimeter(T)','Slope(S)'].map(s=>command(d,s));
 const values=()=>items.map(o=>{const v=planarAnnotationMeasurement(o,createResolver(d)).value;return v===null?null:Number(v.toPrecision(12));});
 assert.deepEqual(values(),[5,6,12,.75]);validateDoc(JSON.parse(JSON.stringify(d)));
 c.xy=[4,0];assert.deepEqual(values(),[4,null,8,0]);c.xy=[4,3];assert.deepEqual(values(),[5,6,12,.75]);
 assert.match(constructionExpression(d,items[0]),/Distance\(A, C\)/);applyConstructionExpression(d,items[0].id,'Distance(A,B)');assert.equal(values()[0],4);
 assert.throws(()=>command(d,'Area(A)'));assert.throws(()=>command(d,'Distance(A,T)'));
});
test('arc length and undefined vertical slope',()=>{
 const {d,a,b,c}=scene();a.xy=[1,0];b.xy=[0,1];c.xy=[-1,0];append(d,{type:'circularArc',name:'K',refs:[a.id,b.id,c.id]});const m=command(d,'ArcLength(K)');assert.ok(Math.abs(planarAnnotationMeasurement(m,createResolver(d)).value-Math.PI)<1e-12);validateDoc(d);b.xy=[1,2];append(d,{type:'segment',name:'Vertical',refs:[a.id,b.id]});assert.equal(planarAnnotationMeasurement(command(d,'Slope(Vertical)'),createResolver(d)).value,null);
});

import {captureObjectSelection,pasteObjectSelection} from '../src/object_clipboard.mjs';
import {planarMeasurementLabel,planarPropertyMeasurements} from '../src/geometry_measurements.mjs';
test('measurement clipboard remaps transitive parents and remains independent',()=>{
 const {d,a,b,c}=scene();append(d,{type:'polygon',name:'T',refs:[a.id,b.id,c.id]});const m=command(d,'Area(T)');
 const [id]=pasteObjectSelection(d,captureObjectSelection(d,[m.id]));const copy=d.objects.find(o=>o.id===id);
 assert.notDeepEqual(copy.refs,m.refs);c.xy=[4,0];const r=createResolver(d);
 assert.equal(planarAnnotationMeasurement(m,r).value,null);assert.equal(planarAnnotationMeasurement(copy,r).value,6);validateDoc(d);
});
test('measurement text and Properties use current unrounded values',()=>{
 const {d}=scene();const m=command(d,'Distance(A,C)');const r=createResolver(d);
 assert.deepEqual(planarPropertyMeasurements(m,r),[['Distance',5]]);
 assert.equal(planarMeasurementLabel({...m,displayLabel:'d_1'},5),'d_1 = 5');
 assert.equal(planarMeasurementLabel({...m,displayLabel:''},5),'5');
});
