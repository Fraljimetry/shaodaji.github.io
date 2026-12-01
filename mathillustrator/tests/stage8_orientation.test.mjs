import test from 'node:test';
import assert from 'node:assert/strict';
import {newScene3D,add3DPlot,sample3DPlot} from '../src/plot3d.mjs';
test('Stage 8: sphere winding points toward positive field and mesh remains watertight',()=>{
 for(const n of [8,17,32])for(const r of [.5,1,2])for(const a of [0,.137,.419])for(const sign of [1,-1]){
 const p=add3DPlot(newScene3D(),'implicit3d',[`${sign}*((x-${a})^2+y^2+z^2-${r*r})`]);
 const m=sample3DPlot(p,n); assert.equal(m.limited,false); assert.ok(m.faces.length);
 const edges=new Map(),vertices=new Set();const key=v=>v.map(x=>Math.round(x*1e7)).join(',');
 for(const [u,v,w] of m.faces){const ks=[u,v,w].map(key);ks.forEach(k=>vertices.add(k));for(let i=0;i<3;i++){const a=ks[i],b=ks[(i+1)%3],k=[a,b].sort().join('|');const e=edges.get(k)||[0,0];e[a<b?0:1]++;edges.set(k,e);}
 const b=v.map((x,i)=>x-u[i]),c=w.map((x,i)=>x-u[i]),cross=[b[1]*c[2]-b[2]*c[1],b[2]*c[0]-b[0]*c[2],b[0]*c[1]-b[1]*c[0]];
 assert.ok(sign*cross.reduce((s,x,i)=>s+x*(u[i]+v[i]+w[i]-(i===0?3*a:0)),0)>0);}
 assert.ok([...edges.values()].every(e=>e[0]===1&&e[1]===1));assert.equal(vertices.size-edges.size+m.faces.length,2);
 }
});
