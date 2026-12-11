import test from 'node:test';
import assert from 'node:assert/strict';
import {createDependencyGraph,sliderDependents,effectivelyLocked,lockedObjectIds,usesSlider} from '../src/dependency_graph.mjs';
const objects=[{id:'a',type:'point',xyExpr:['k+1','0']},{id:'b',type:'point'},{id:'p',refs:['a','b']},{id:'e',refs:['a','b'],edgeOf:'p'},{id:'q',refs:['e','b']}];
test('ownership is structural but not a geometric edge',()=>{
 const g=createDependencyGraph(objects);
 assert.deepEqual([...g.descendants(['p'])],['p','e','q']);
 assert.deepEqual(g.dependencyOrder(['q']),['a','b','p','e','q']);
 assert.deepEqual([...createDependencyGraph(objects,{ownership:false}).descendants(['p'])],['p']);
 assert.deepEqual([...g.ancestors(['e'])],['e','a','b','p']);
});
test('iterative traversal detects cycles and missing dependencies, allows explicit external ids',()=>{
 assert.throws(()=>createDependencyGraph([{id:'a',refs:['b']},{id:'b',refs:['a']}]).dependencyOrder(['a']),/Cyclic/);
 const g=createDependencyGraph([{id:'a',refs:['axis']}]);
 assert.throws(()=>g.dependencyOrder(['a']),/Missing/);
 assert.deepEqual(g.dependencyOrder(['a'],{external:id=>id==='axis'}),['a']);
 const chain=Array.from({length:10000},(_,i)=>({id:String(i),refs:i?[String(i-1)]:[]}));
 const deep=createDependencyGraph(chain);assert.equal(deep.dependencyOrder(['9999']).length,10000);assert.equal(deep.descendants(['0']).size,10000);
});
test('slider dependencies and inherited locks agree without matching identifier substrings',()=>{
 const doc={objects:[...objects,{id:'unrelated',type:'function',expr:'kk+k2'}],algebra:{sliders:[{name:'k',locked:true},{name:'kk'},{name:'k2'}]}};
 assert.equal(usesSlider(doc.objects.at(-1),'k',['k','kk','k2']),false);
 assert.deepEqual([...sliderDependents(doc,'k')],['a','p','e','q']);
 const locked=lockedObjectIds(doc);for(const o of doc.objects)assert.equal(effectivelyLocked(doc,o.id),locked.has(o.id));
 doc.algebra.sliders[0].locked=false;assert.equal(lockedObjectIds(doc).size,0);
});
test('external locked roots are inherited by reference, without becoming document objects',()=>{
 const doc={objects:[{id:'a',refs:['axis-x']},{id:'b',refs:['a']},{id:'c'}]};
 assert.equal(effectivelyLocked(doc,'b',['axis-x']),true);
 assert.equal(effectivelyLocked(doc,'axis-x',['axis-x']),true);
 assert.equal(effectivelyLocked(doc,'c',['axis-x']),false);
 assert.deepEqual([...lockedObjectIds(doc,['axis-x'])],['axis-x','a','b']);
});

test('plot dependencies mirror implicit multiplication and variable shadowing',()=>{
 const plots=[{id:'f',type:'function',expr:'2k+xk'},{id:'i',type:'implicit',expr:'x^2+y^2=2k'},{id:'v',type:'vectorField',xExpr:'yk',yExpr:'x'},{id:'c',type:'domainColoring',expr:'zk+i'},{id:'p',type:'parametric',parameter:'t',xExpr:'tk',yExpr:'t'},{id:'r',type:'parametric',polar:true,parameter:'t',xExpr:'cos(t)',yExpr:'sin(t)',rExpr:'2k'},{id:'u',type:'function',expr:'k2+kk+1e-3'}];
 const doc={objects:plots,algebra:{sliders:[{name:'k',locked:true},{name:'k2'},{name:'kk'},{name:'t'},{name:'x'}]}};
 assert.deepEqual([...sliderDependents(doc,'k')],['f','i','v','c','p','r']);
 assert.deepEqual([...lockedObjectIds(doc)],['f','i','v','c','p','r']);
 assert.equal(usesSlider(plots[4],'t',['t','k']),false);
 assert.equal(usesSlider(plots[0],'x',['x','k']),false);
 assert.equal(usesSlider(plots[6],'k2',['k','k2','kk']),true);
});


test('malformed and repeated graph identities fail before traversal',()=>{
 for(const objects of [[{id:'a'},{id:'a'}],[{id:''}],[{id:'a',refs:'b'}],[{id:'a',refs:[null]}],[{id:'a',edgeOf:3}],[null]])assert.throws(()=>createDependencyGraph(objects),/dependency (identity|references)/);
 const g=createDependencyGraph([{id:'a',refs:['b','b']},{id:'b'}]);assert.deepEqual(g.dependencyOrder(['a']),['b','a']);
});

test('wide shared dependency graph preserves complete topological order and lock closure at planar capacity',()=>{
 const objects=[{id:'root',type:'point',locked:true},{id:'other',type:'point'}];
 for(let i=0;i<4999;i++)objects.push({id:`a${i}`,refs:['root','other']},{id:`b${i}`,refs:[`a${i}`,'other']});
 const graph=createDependencyGraph(objects),order=graph.dependencyOrder(objects.map(o=>o.id).reverse()),positions=new Map(order.map((id,i)=>[id,i]));
 assert.equal(order.length,10000);assert.equal(positions.size,10000);
 for(const o of objects)for(const ref of o.refs??[])assert.ok(positions.get(ref)<positions.get(o.id));
 const descendants=graph.descendants(['root']);assert.equal(descendants.size,9999);assert.deepEqual(lockedObjectIds({objects}),descendants);
});
