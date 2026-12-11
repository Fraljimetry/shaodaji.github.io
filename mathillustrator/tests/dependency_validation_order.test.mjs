import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,append,command,validateDoc,get,clone} from '../src/model.mjs';
test('cyclic constrained construction rejects before numerical undefined-state resolution',()=>{
 const d=newDoc();const a=command(d,'A=(0,0)'),b=command(d,'B=(1,1)'),line=command(d,'L=Line(A,B)');
 const p=append(d,{type:'pointOnObject',refs:[line.id],parameter:.5});
 assert.doesNotThrow(()=>validateDoc(d));line.refs[0]=p.id;
 assert.throws(()=>validateDoc(d),/Cyclic object dependency/);
});
test('only real built-in axis identities are considered external objects',()=>{
 const d=newDoc();assert.equal(get(d,'constructor'),undefined);assert.equal(get(d,'toString'),undefined);assert.equal(get(d,'__proto__'),undefined);assert.equal(get(d,'axis-x').type,'axis');
 const a=command(d,'A=(0,0)'),b=command(d,'B=(1,1)'),l=command(d,'L=Line(A,B)');const copy=clone(d);copy.objects.find(o=>o.id===l.id).refs[1]='constructor';assert.throws(()=>validateDoc(copy),/Dangling/);
});
