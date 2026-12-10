import test from 'node:test';
import assert from 'node:assert/strict';
import {safeCoord3D,validateGeometry3D,resolveGeometry3D} from '../src/geometry3d_model.mjs';
const p=(id,xyz)=>({id,type:'point',xyz});
const c=(id,type,...refs)=>({id,type,refs});
test('finite dense spatial coordinates',()=>{
 assert.equal(safeCoord3D([1,2,3]),true);
 for(const a of [[1,2],[1,2,NaN],[1,2,Infinity],[1,2,1e9],[1,2,'3'],Array(3),null])assert.equal(safeCoord3D(a),false);
});
test('reject invalid identities and reference schemas',()=>{
 for(const a of [[p('a',[0,0,0]),p('a',[1,1,1])],[p('',[0,0,0])],[c('s','segment','a','b')],[c('s','unknown','a','b')],[p('a',[0,0,0]),{...p('b',[1,1,1]),refs:[]}],[{...p('a',[0,0,0]),edgeOf:'b'}],[{id:'s',type:'line',refs:Array(2)}]])assert.throws(()=>validateGeometry3D(a));
});
test('reject cycles and non-point references',()=>{
 assert.throws(()=>validateGeometry3D([c('a','midpoint','b','b'),c('b','midpoint','a','a')]),/Cyclic/);
 assert.throws(()=>validateGeometry3D([p('a',[0,0,0]),c('s','segment','a','a'),c('t','line','s','a')]),/point references/);
});
test('resolve unsorted dependencies and all four linear tools',()=>{
 const objects=[...['segment','line','ray','arrow'].map(t=>c(t,t,'a','m')),c('m','midpoint','a','b'),p('b',[4,6,12]),p('a',[0,0,0])];
 const r=resolveGeometry3D(objects);
 assert.deepEqual(r.get('m').xyz,[2,3,6]);
 for(const [t,domain] of [['segment','segment'],['line','infinite'],['ray','ray'],['arrow','segment']]){
  const s=r.get(t);assert.equal(s.length,7);assert.equal(s.domain,domain);assert.deepEqual(s.d,[2/7,3/7,6/7]);
 }
});
test('degenerate construction recovers after moving parent',()=>{
 const objects=[p('a',[0,0,0]),p('b',[0,0,0]),c('m','midpoint','a','b'),c('s','segment','a','m')];
 assert.equal(resolveGeometry3D(objects).get('s'),null);
 objects[1].xyz=[0,0,8];assert.equal(resolveGeometry3D(objects).get('s').length,4);
});
test('JSON roundtrip preserves model and resolution without mutation',()=>{
 const objects=[p('a',[1,2,3]),p('b',[4,5,6]),c('s','arrow','a','b')];const json=JSON.stringify(objects);
 assert.deepEqual(resolveGeometry3D(JSON.parse(json)),resolveGeometry3D(objects));
 assert.equal(JSON.stringify(objects),json);
 const result=resolveGeometry3D(objects);result.get('a').xyz[0]=99;assert.equal(objects[0].xyz[0],1);
});
test('spatial styles validate and survive resolution',()=>{
 const point={...p('a',[0,0,0]),color:'#aabbcc',pointSize:8};
 const objects=[point,p('b',[1,0,0]),{...c('s','segment','a','b'),lineWidth:4,color:'#123456'}];
 assert.equal(resolveGeometry3D(JSON.parse(JSON.stringify(objects))).get('s').length,1);
 assert.doesNotThrow(()=>validateGeometry3D([{...point,lineWidth:100}]));
 for(const style of [{color:'red'},{pointSize:0},{pointSize:101},{lineWidth:Infinity},{lineWidth:101}])assert.throws(()=>validateGeometry3D([{...point,...style}]));
});
test('spatial opacity is optional, bounded and independent of mathematical validity',()=>{
 const objects=[{...p('a',[0,0,0]),opacity:0},p('b',[1,0,0]),{...c('s','segment','a','b'),opacity:.35}];
 assert.equal(resolveGeometry3D(JSON.parse(JSON.stringify(objects))).get('s').length,1);
 for(const opacity of [-.01,1.01,NaN,Infinity,null,'0.5'])assert.throws(()=>validateGeometry3D([{...objects[0],opacity}]),/opacity/);
 for(const opacity of [0,.5,1])assert.doesNotThrow(()=>validateGeometry3D([{...objects[0],opacity}]));
});
