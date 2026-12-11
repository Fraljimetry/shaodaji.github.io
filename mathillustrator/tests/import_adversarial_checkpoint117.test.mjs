import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,addPoint,validateDoc} from '../src/model.mjs';
import {createSlider} from '../src/algebra.mjs';
import {compareAndWrite,coordinateSave} from '../src/storage.mjs';
for(const key of ['name','id'])test('import rejects spatial slider '+key+' collision without mutating input',()=>{
 const d=newDoc();createSlider(d,'P');d.scene3d.geometry=[{id:'g1',type:'point',name:'Q',xyz:[1,2,3]}];
 // Valid spatial point schema is checked independently before collision.
 d.scene3d.geometry[0][key]='P';
 if(key==='id'){d.scene3d.geometry[0].id='g1';d.algebra.sliders[0].name='g1';}
 const before=JSON.stringify(d);assert.throws(()=>validateDoc(d),/Slider and object names must be distinct/);assert.equal(JSON.stringify(d),before);
});
for(const [name,mutate] of Object.entries({duplicate:d=>d.objects.push({...d.objects[0]}),dangling:d=>{d.objects[0].type='midpoint';delete d.objects[0].xy;d.objects[0].refs=['o2','o3'];},invalidCoordinate:d=>d.objects[0].xy=[null,1],invalidFlag:d=>d.objects[0].locked='false',invalidStyle:d=>d.objects[0].style.opacity=2,invalidCounter:d=>d.nextId=1,invalidScene:d=>d.scene3d=null,invalidAlgebra:d=>d.algebra={sliders:null},invalidSettings:d=>d.settings=null}))test('reject malformed '+name+' without mutation',()=>{const d=newDoc();addPoint(d,[1,2],'A');mutate(d);const before=JSON.stringify(d);assert.throws(()=>validateDoc(d));assert.equal(JSON.stringify(d),before);});
test('storage quota failure preserves earlier bytes',()=>{let current='old';const storage={getItem:()=>current,setItem:()=>{throw Error('quota')}};assert.throws(()=>compareAndWrite(storage,'p','old','new'),/quota/);assert.equal(current,'old');});
test('serialized competing saves preserve winner',async()=>{let current='old',tail=Promise.resolve();const storage={getItem:()=>current,setItem:(_,v)=>{current=v;}};const locks={request:(_,opts,fn)=>{const next=tail.then(fn);tail=next.catch(()=>{});return next;}};const results=await Promise.all(Array.from({length:100},(_,i)=>coordinateSave(locks,'p',()=>compareAndWrite(storage,'p','old','writer'+i))));assert.equal(results.filter(r=>r.ok).length,1);assert.equal(current,'writer0');});
