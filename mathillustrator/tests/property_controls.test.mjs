import test from 'node:test';
import assert from 'node:assert/strict';
import {createPropertyControls,numericExpression,rangeHint,appearanceCapabilities,formatMeasurement} from '../src/property_controls.mjs';

class Element {
 constructor(tag){this.tagName=tag;this.children=[];this.dataset={};this.listeners={};this.attributes={};this.classList={contains:()=>false,add:()=>{}};}
 append(...children){this.children.push(...children);for(const child of children)if(child instanceof Element)child.parentElement=this;}
 closest(tag){return this.tagName===tag?this:this.parentElement?.closest(tag);}
 setAttribute(key,value){this.attributes[key]=value;}
 addEventListener(key,fn){const previous=this.listeners[key];this.listeners[key]=previous?(event)=>{previous(event);fn(event);}:fn;}
}
function fixture(){
 const messages=[];
 const document={createElement:tag=>new Element(tag),createTextNode:text=>text};
 const controls=createPropertyControls({document,language:()=> 'en',notice:msg=>messages.push(msg),appendColorSwatches:()=>{throw Error('Unexpected color swatches');}});
 return {controls,root:new Element('div'),messages};
}
test('numeric property contract accepts arithmetic and rejects invalid limits',()=>{
 assert.equal(numericExpression('2*pi'),2*Math.PI);
 assert.throws(()=>numericExpression('1/0'),/finite/i);
 assert.throws(()=>numericExpression('2.5',{integer:true}),/whole number/);
 assert.throws(()=>numericExpression('9',{max:8}),/within/);
 assert.equal(rangeHint({min:0,max:1}),'Range: 0–1');
});
test('field commits numeric values and restores accepted values after rejection or synchronization',()=>{
 const {controls,root,messages}=fixture();const edits=[];
 const input=controls.field(root,'Density',5,'number',value=>{edits.push(value);return value!==7;},{min:3,max:12,step:1});
 input.value='2*3';input.onchange();assert.equal(input.value,'6');assert.deepEqual(edits,[6]);
 input.value='7';input.onchange();assert.equal(input.value,'6');
 input.value='13';input.onchange();assert.equal(input.value,'6');assert.equal(messages.length,1);
 input.listeners['properties-synced']({detail:{value:'8'}});input.value='';input.onchange();assert.equal(input.value,'8');
});
test('parameter range edits are atomic and invalid drafts restore all bounds',()=>{
 const {controls,root,messages}=fixture();const object={tMin:0,tMax:1};let commits=0;
 controls.parameterRanges(root,['tMin','tMax'],object,numericExpression,fn=>{commits++;fn(object);});
 const [min,max]=root.children[0].children.map(label=>label.children[0]);
 const enter={key:'Enter',isComposing:false,preventDefault(){},stopPropagation(){}};
 min.value='2';max.value='pi';min.listeners.keydown(enter);assert.equal(commits,1);assert.equal(object.tMax,Math.PI);
 min.value='4';max.value='3';max.listeners.keydown(enter);assert.equal(commits,1);assert.equal(min.value,'2');assert.equal(max.value,String(Math.PI));assert.equal(messages.length,1);
});

test('dimension-neutral appearance roles preserve point, stroke and raster capabilities',()=>{
 assert.deepEqual(appearanceCapabilities({point:true}),{size:true,width:false,fill:false,opacity:false,range:false});
 assert.equal(appearanceCapabilities().width,true);
 assert.equal(appearanceCapabilities({raster:true}).width,false);
 assert.equal(appearanceCapabilities({fill:true,opacity:true,range:true}).fill,true);
});

test('shared measurements format finite values without mutating the model',()=>{
 const {controls,root}=fixture();
 for(const value of [2.653164812345,48.3054556789,0,-4.335416158040364]){
  const input=controls.measurementField(root,'Distance',value);
  assert.equal(input.value,String(Number(value.toPrecision(7))));
  assert.equal(input.readOnly,true);
 }
 assert.equal(controls.measurementField(root,'Distance',null).value,'—');
});

test('initial and live measurement formatting share the finite-value contract',()=>{
 const {controls,root}=fixture();
 for(const value of [undefined,null,NaN,Infinity,-Infinity,0,-0,1e-12,1e24,-1.234567891]){
  const expected=Number.isFinite(value)?String(Number(value.toPrecision(7))):'—';
  assert.equal(formatMeasurement(value),expected);
  assert.equal(controls.measurementField(root,'Distance',value).value,expected);
 }
});
test('precision-aware numeric fields preserve stored precision and accept arithmetic',()=>{
 const {controls,root}=fixture();let value=Math.PI;
 const input=controls.field(root,'Parameter',value,'number',v=>{value=v;},{precision:true});
 assert.equal(input.value,'3.141593');input.listeners.focus();assert.equal(input.value,String(Math.PI));
 input.onchange();assert.equal(value,Math.PI);input.value='pi/4';input.onchange();assert.equal(value,Math.PI/4);
});

test('shared choice and checkbox rollback to latest accepted edit, not initial render state',()=>{
 const {controls,root}=fixture();
 const select=controls.propertyChoice(root,'Style',[['solid','Solid'],['dashed','Dashed'],['dotted','Dotted']],'solid',v=>v!=='dotted');
 select.value='dashed';select.onchange();assert.equal(select.value,'dashed');
 select.value='dotted';select.onchange();assert.equal(select.value,'dashed');
 let reject=false;const check=controls.propertyCheck(root,'Visible',false,()=>!reject);
 check.checked=true;check.onchange();assert.equal(check.checked,true);
 reject=true;check.checked=false;check.onchange();assert.equal(check.checked,true);
});


test('synchronized color, choice and checkbox controls use the live rollback baseline',()=>{
 const {controls,root}=fixture();const edits=[];
 const color=controls.field(root,'Fill','#112233','color',v=>{edits.push(v);return true;});
 color.value='#445566';color.listeners['properties-synced']({detail:{value:color.value}});
 color.value='#112233';color.onchange();assert.deepEqual(edits,['#112233']);
 const select=controls.propertyChoice(root,'Style',[['solid','Solid'],['dashed','Dashed'],['dotted','Dotted']],'solid',()=>false);
 select.value='dashed';select.listeners['properties-synced']({detail:{value:select.value}});
 select.value='dotted';select.onchange();assert.equal(select.value,'dashed');
 const check=controls.propertyCheck(root,'Visible',false,()=>false);
 check.checked=true;check.listeners['properties-synced']({detail:{value:true}});
 check.checked=false;check.onchange();assert.equal(check.checked,true);
});

 test('unchanged parameter ranges do not invoke edit transactions',()=>{
 const {controls,root}=fixture();let commits=0;const object={tMin:0,tMax:Math.PI};
 controls.parameterRanges(root,['tMin','tMax'],object,numericExpression,fn=>{commits++;fn(object);});
 const [min,max]=root.children[0].children.map(label=>label.children[0]);
 const enter={key:'Enter',isComposing:false,preventDefault(){},stopPropagation(){}};
 max.value='pi';max.listeners.keydown(enter);assert.equal(commits,0);assert.equal(max.value,String(Math.PI));
 min.value='1';min.listeners.keydown(enter);assert.equal(commits,1);max.listeners.keydown(enter);assert.equal(commits,1);
 });

test('idle precision fields compact synchronized values but retain full precision on focus',()=>{
 const {controls,root}=fixture();let commits=0;const input=controls.field(root,'Parameter',1,'number',()=>{commits++;},{precision:true});
 input.listeners['properties-synced']({detail:{value:String(Math.PI)}});assert.equal(input.value,'3.141593');
 input.listeners.focus();assert.equal(input.value,String(Math.PI));input.onchange();assert.equal(commits,0);
});

test('planar drawing region starts unbounded, commits partial bounds and clears independently',()=>{
 const {controls,root,messages}=fixture();const edits=[];
 controls.drawingRegion(root,{}, {dimension:2,parseBound:numericExpression,commit:v=>edits.push(v)});
 const inputs=root.children[0].children.slice(0,4).map(label=>label.children[0]);
 const enter={key:'Enter',isComposing:false,preventDefault(){},stopPropagation(){}};
 assert.deepEqual(inputs.map(i=>i.value),['','','','']);
 assert.deepEqual(inputs.map(i=>i.placeholder),['−∞','+∞','−∞','+∞']);
 inputs[0].value='-2*pi';inputs[0].listeners.keydown(enter);assert.deepEqual(edits.at(-1),{xMin:-2*Math.PI});
 inputs[1].value='-10';inputs[1].listeners.keydown(enter);assert.equal(messages.length,1);assert.equal(inputs[1].value,'');
 inputs[3].value='4';inputs[3].listeners.keydown(enter);assert.deepEqual(edits.at(-1),{xMin:-2*Math.PI,yMax:4});
 inputs[0].value='';inputs[0].listeners.keydown(enter);assert.deepEqual(edits.at(-1),{yMax:4});
 inputs[3].value='';inputs[3].listeners.keydown(enter);assert.deepEqual(edits.at(-1),{});
 const radius=root.children[0].children[4].children[0].children[0];radius.value='2';radius.listeners.keydown(enter);assert.deepEqual(edits.at(-1),{xMin:-2,xMax:2,yMin:-2,yMax:2});
});
test('spatial drawing region and parameter intervals still reject blank bounds',()=>{
 const {controls,root,messages}=fixture();const edits=[];
 controls.drawingRegion(root,{xMin:-1,xMax:1,yMin:-1,yMax:1,zMin:-1,zMax:1},{dimension:3,parseBound:numericExpression,commit:v=>edits.push(v)});
 const input=root.children[0].children[0].children[0];input.value='';input.listeners.keydown({key:'Enter',isComposing:false,preventDefault(){},stopPropagation(){}});
 assert.equal(input.value,'-1');assert.equal(edits.length,0);assert.equal(messages.length,1);
});

test('ML08: arithmetic fields request a full keyboard without text correction',()=>{
 const {controls,root}=fixture();
 const field=controls.field(root,'Parameter',1,'number',()=>true);
 const coordinate=controls.coordinateInput(root,'x',{read:()=>1,format:String,expression:true});
 for(const input of [field,coordinate]){
  assert.equal(input.inputMode,'text');assert.equal(input.spellcheck,false);
  for(const key of ['autocapitalize','autocorrect','autocomplete'])assert.equal(input.attributes[key],'off');
 }
});
