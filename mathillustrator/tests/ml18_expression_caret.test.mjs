import test from 'node:test';
import assert from 'node:assert/strict';
import {moveExpressionCaret,insertExpressionSymbol} from '../src/property_controls.mjs';
test('caret reaches hidden closing delimiters without modifying the draft',()=>{
 const value='sin(x)*cos(y)+sin(y)*cos(z)+sin(z)*cos(x)';
 const input={value,selectionStart:value.length-2,selectionEnd:value.length-2,scrollWidth:500,dispatchEvent(e){this.event=e.type;},focus(){},setSelectionRange(a,b){this.selectionStart=a;this.selectionEnd=b;}};
 moveExpressionCaret(input,'end');assert.equal(input.selectionStart,value.length);assert.equal(input.scrollLeft,500);assert.equal(input.event,'expression-caret-change');
 moveExpressionCaret(input,'left');assert.equal(input.selectionStart,value.length-1);
 moveExpressionCaret(input,'right');assert.equal(input.selectionStart,value.length);
 moveExpressionCaret(input,'start');assert.equal(input.selectionStart,0);assert.equal(input.scrollLeft,0);
 input.selectionStart=3;input.selectionEnd=8;moveExpressionCaret(input,'right');assert.equal(input.selectionStart,8);
 input.selectionStart=3;input.selectionEnd=8;moveExpressionCaret(input,'left');assert.equal(input.selectionStart,3);
 input.readOnly=true;moveExpressionCaret(input,'end');assert.equal(input.selectionStart,3);assert.equal(input.value,value);
});

test('symbol insertion replaces only selection and emits a draft input event',()=>{
 const input={value:'sin(x)',selectionStart:4,selectionEnd:5,scrollWidth:100,focus(){},setRangeText(v,a,b){this.value=this.value.slice(0,a)+v+this.value.slice(b);this.selectionStart=this.selectionEnd=a+v.length;},dispatchEvent(e){this.event=e.type;}};
 insertExpressionSymbol(input,'^');assert.equal(input.value,'sin(^)');assert.equal(input.selectionStart,5);assert.equal(input.event,'input');
 input.selectionStart=input.selectionEnd=input.value.length;insertExpressionSymbol(input,')');assert.equal(input.value,'sin(^))');assert.equal(input.scrollLeft,100);
 input.readOnly=true;insertExpressionSymbol(input,'+');assert.equal(input.value,'sin(^))');
});
