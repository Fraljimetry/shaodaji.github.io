import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
const start=source.indexOf('function face3DFill(face){');
const end=source.indexOf('\nfunction face3DElement',start);
assert.ok(start>=0&&end>start);
const fill=runInNewContext(source.slice(start,end)+'\nface3DFill');
const rgb=s=>s.match(/\d+/g).map(Number);
test('solid surface whitening is bounded and lighting remains monotonic',()=>{
 for(const color of ['#000000','#336699','#ff0000','#eeeeee']){
  const base=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16));
  let last=base;
  for(let i=0;i<=100;i++){
   const shade=i/100, actual=rgb(fill({color,shade}));
   actual.forEach((v,k)=>{assert.ok(v>=last[k]);assert.ok(v<=Math.round(base[k]+.4*(255-base[k])));});
   last=actual;
  }
 }
 assert.equal(fill({color:'#000000',shade:1}),'rgb(102,102,102)');
 assert.equal(fill({color:'#000000',shade:0}),'rgb(13,13,13)');
});
test('gradient and domain-color branches retain their previous channel arithmetic',()=>{
 for(const shade of [0,.26,.5,1]) for(const mode of ['rangeColor','domainColoring']){
  const factor=mode==='rangeColor'?.38+.62*shade:.74+.26*shade;
  assert.deepEqual(rgb(fill({color:'#336699',shade,[mode]:true})),[51,102,153].map(v=>Math.round(v*factor)));
 }
});
