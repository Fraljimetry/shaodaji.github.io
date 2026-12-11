import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit3DAlgebra} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {scalarValues} from '../src/algebra.mjs';
const html=readFileSync(new URL('../tutorial.html',import.meta.url),'utf8');
const examples=new Map();
for(const [,id,code] of html.matchAll(/<pre data-spatial-example="([^"]+)"><code>([\s\S]*?)<\/code><\/pre>/g)){
 if(!examples.has(id))examples.set(id,[]);
 examples.get(id).push(code);
}
const expected={sphere:7,branches:9,dynamic:4,rotation:7,polytope:6};
for(const [id,count] of Object.entries(expected))test(`Public tutorial: ${id} bilingual example resolves`,()=>{
 const versions=examples.get(id);assert.equal(versions?.length,2);assert.equal(versions[0],versions[1]);
 const d=newDoc();d.settings.plot3dEnabled=true;
 const commands=versions[0].split('\n');assert.equal(commands.length,count);
 for(const command of commands)submit3DAlgebra(d,command);
 const resolve=()=>resolveGeometry3D(d.scene3d.geometry,scalarValues(d));
 const get=name=>resolve().get(d.scene3d.geometry.find(o=>o.name===name).id);
 for(const o of d.scene3d.geometry)assert.ok(resolve().get(o.id),o.name);
 if(id==='polytope'){assert.equal(get('P').vertices.length,4);assert.equal(get('Q').vertices.length,8);}
 if(id==='sphere'){assert.equal(get('C').radius,1);assert.ok(Math.abs(get('v').value-4*Math.PI/3)<1e-12);}
 if(id==='branches'){assert.deepEqual(get('X').xyz,[-1,0,0]);assert.deepEqual(get('Y').xyz,[1,0,0]);assert.deepEqual(get('M').xyz,[0,0,0]);}
 if(id==='dynamic'){d.algebra.sliders[0].value=0;assert.equal(get('P'),null);assert.equal(get('L'),null);d.algebra.sliders[0].value=-1;assert.deepEqual(get('P').xyz,[-1,-1,1]);assert.ok(get('L'));}
 if(id==='rotation'){d.algebra.sliders[0].value=1.5;assert.ok(Math.abs(get('D').value-1)<1e-12);assert.ok(Math.abs(get('R').xyz[1]-Math.sin(1.5))<1e-12);}
 validateDoc(JSON.parse(JSON.stringify(d)));
});
test('Public tutorial does not deny existing spatial Algebra or Properties',()=>{
 assert.equal(examples.size,5);
 assert.doesNotMatch(html,/Algebra is limited to the|make the 3D Algebra sidebar programmable|3D does not show a separate Expression|本功能<strong>仅限二维|三维属性不另设|不表示三维对象可以通过侧栏代数定义/);
});
