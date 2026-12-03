import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
const start=source.indexOf('function face3DFill(face){');
const end=source.indexOf('\nfunction face3DElement',start);
assert.ok(start>=0&&end>start);
const {fill,mesh}=runInNewContext(source.slice(start,end)+'\n({fill:face3DFill,mesh:face3DMesh})');
const rgb=s=>s.match(/\d+/g).map(Number);
const luma=([r,g,b])=>.2126*r+.7152*g+.0722*b;
// R412 intentionally supersedes R399's whitening-only ramp. Compare against
// the original formula over the actual world-light interval [.26,1].
test('every solid RGB channel stays bounded, monotonic and gains contrast',()=>{
 for(let r=0;r<=255;r+=15)for(let g=0;g<=255;g+=15)for(let b=0;b<=255;b+=15){
  const base=[r,g,b],color='#'+base.map(v=>v.toString(16).padStart(2,'0')).join('');
  let last=rgb(fill({color,shade:0}));
  for(let i=1;i<=20;i++){
   const actual=rgb(fill({color,shade:i/20}));
   actual.forEach((v,k)=>{assert.ok(v>=last[k]);assert.ok(v<=Math.round(base[k]+.4*(255-base[k])));});last=actual;
  }
  const low=rgb(fill({color,shade:.26})),high=rgb(fill({color,shade:1}));
  const old=shade=>base.map(v=>Math.round(v+(255-v)*(.05+.35*shade)));
  assert.ok(luma(high)-luma(low)>luma(old(1))-luma(old(.26))+10,color);
  for(const shade of [.26,.5,.75,1]){
   const face={color,shade},ink=mesh(face,true);
   assert.equal(ink,luma(base)<128?'#ffffff':'#000000',color);
   assert.equal(mesh(face,false),null,color);
   assert.equal(ink,mesh({...face,shade:0},true),color);
  }
 }
 assert.equal(fill({color:'#000000',shade:1}),'rgb(92,92,92)');
 assert.equal(fill({color:'#ffffff',shade:.26}),'rgb(153,153,153)');
});
test('gradient and domain-color branches retain their previous channel arithmetic and no mesh stroke',()=>{
 for(const shade of [0,.26,.5,1]) for(const mode of ['rangeColor','domainColoring']){
  const factor=mode==='rangeColor'?.38+.62*shade:.74+.26*shade;
  const face={color:'#336699',shade,[mode]:true};
  assert.deepEqual(rgb(fill(face)),[51,102,153].map(v=>Math.round(v*factor)));
  assert.equal(mesh(face,true),null);
  assert.equal(mesh(face,false),null);
 }
});
