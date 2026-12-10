import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit3DAlgebra,applySpatialConstructionExpression} from '../src/construction_expression3d.mjs';
import {spatialRelationCandidates,spatialWholeTransformAppearance} from '../src/geometry3d_model.mjs';

test('whole-shape transformations preserve explicit appearance across construction paths',()=>{
 const d=newDoc(); const add=s=>submit3DAlgebra(d,s);
 for(const s of ['A=(0,0,0)','B=(2,0,0)','C=(0,2,0)','D=(0,0,2)','V=Vector(A,D)','L=Line(A,D)','P=Plane(A,B,C)','S=Sphere(A,B)','T=Triangle(A,B,C)'])add(s);
 const objects=d.scene3d.geometry, byName=n=>objects.find(o=>o.name===n);
 const source=byName('S');const style={color:'#123456',lineWidth:3.5,opacity:0,fillColor:'#abcdef',fillEnabled:false,linePattern:'dotted'};
 Object.assign(source,style,{hidden:true,locked:true,displayLabel:'source'});
 const modes=[['translatedPoint','V',undefined,'Translate(S,V)'],['rotatedPoint','L',1,'Rotate(S,L,amount=1)'],['reflectedPoint','P',undefined,'Reflect(S,P)'],['dilatedPoint','A',2,'Dilate(S,A,amount=2)'],['axialReflection','L',undefined,'AxialReflection(S,L)'],['pointReflection','A',undefined,'PointReflection(S,A)']];
 for(const [mode,parent,param,expr] of modes){
  const [pointer]=spatialRelationCandidates(objects,mode,[source.id,byName(parent).id],param);assert.ok(pointer,mode);
  const algebra=add(expr);for(const candidate of [pointer,algebra]){
   assert.deepEqual(spatialWholeTransformAppearance(candidate),style,mode);
   for(const key of ['hidden','locked','displayLabel'])assert.equal(candidate[key],undefined,mode);
  }
 }
 const copy=add('Dilate(S,A,amount=3)');copy.color='#fedcba';copy.opacity=.5;
 applySpatialConstructionExpression(d,copy.id,'Dilate(S,A,amount=4)');assert.equal(copy.color,'#fedcba');assert.equal(copy.opacity,.5);assert.equal(copy.transformParameter,4);
 validateDoc(JSON.parse(JSON.stringify(d)));
});
