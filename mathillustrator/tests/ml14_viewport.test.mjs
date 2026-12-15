import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {test} from 'node:test';
import assert from 'node:assert/strict';
const source=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
const start=source.indexOf(' const viewport=window.visualViewport;');
const end=source.indexOf(' const bar=document.querySelector',start);
const code=source.slice(start,end);
function fixture(){
 const target=(props={})=>Object.assign(new EventTarget(),props);
 const values=new Map(), classes=new Set();
 const viewport=target({height:350,scale:1,offsetTop:0});
 const window=target({visualViewport:viewport,innerHeight:844});
 const mobile=target({matches:true});
 const document=target({activeElement:{matches:()=>true},documentElement:{style:{setProperty:(k,v)=>values.set(k,v),removeProperty:k=>values.delete(k)},classList:{toggle:(k,v)=>v?classes.add(k):classes.delete(k)}}});
 runInNewContext(code,{window,mobile,document,requestAnimationFrame:fn=>fn()});
 const height=()=>values.get('--mi-visible-height');
 const fire=(t,e)=>t.dispatchEvent(new Event(e));
 return {viewport,window,mobile,document,classes,height,fire};
}
test('initial keyboard constraint and panned visual viewport',()=>{
 const f=fixture();assert.equal(f.height(),'350px');f.viewport.offsetTop=120;f.fire(f.viewport,'scroll');assert.equal(f.height(),'470px');
 f.viewport.offsetTop=600;f.fire(f.viewport,'scroll');assert.equal(f.height(),'844px');
});
test('pinch zoom, viewport restoration and desktop transition clear constraint',()=>{
 const f=fixture();f.viewport.scale=1.5;f.fire(f.viewport,'resize');assert.equal(f.height(),undefined);assert.equal(f.classes.size,0);
 f.viewport.scale=1;f.viewport.height=844;f.fire(f.window,'pageshow');assert.equal(f.height(),undefined);
 f.viewport.height=300;f.fire(f.window,'resize');assert.equal(f.height(),'300px');f.mobile.matches=false;f.fire(f.mobile,'change');assert.equal(f.height(),undefined);
});
test('focus change and orientation resize recompute constraint',()=>{
 const f=fixture();f.document.activeElement={matches:()=>false};f.fire(f.document,'focusout');assert.equal(f.height(),'350px');
 f.viewport.height=844;f.fire(f.viewport,'resize');assert.equal(f.height(),undefined);
 f.document.activeElement={matches:()=>true};f.window.innerHeight=390;f.viewport.height=240;f.fire(f.document,'focusin');assert.equal(f.height(),'240px');
 f.viewport.height=390;f.fire(f.window,'resize');assert.equal(f.height(),undefined);
});

test('focus transfer retains constraint and recovered viewport clears without blur',()=>{
 const f=fixture();f.document.activeElement=null;f.fire(f.document,'focusout');assert.equal(f.height(),'350px');
 f.document.activeElement={matches:()=>true};f.fire(f.document,'focusin');assert.equal(f.height(),'350px');
 f.viewport.height=844;f.fire(f.viewport,'resize');assert.equal(f.height(),undefined);
});
