import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parseCurveExpression,parseComplexExpression} from '../src/plot_modes.mjs';
const html=readFileSync(new URL('../expression-reference.html',import.meta.url),'utf8');
const source=readFileSync(new URL('../src/plot_modes.mjs',import.meta.url),'utf8');
const section=id=>html.split(`id="${id}">`)[1].split('</section>')[0];
const realNames=[...source.split('const REAL_FUNCS={')[1].split('};')[0].split('mod:')[0].matchAll(/\b([a-z][a-z0-9]*):/g)].map(m=>m[1]).concat(['mod','clamp']);
const complexNames=[...source.split('const COMPLEX_FUNCTIONS=')[1].split(';')[0].matchAll(/'([^']+)'/g)].map(m=>m[1]);
for(const [id,names] of [['real-functions',realNames],['complex-functions',complexNames]])test(`${id}: both language tables match actual parser inventory`,()=>{
 const tables=[...section(id).matchAll(/<table>(.*?)<\/table>/gs)];assert.equal(tables.length,2);
 for(const [,table] of tables){const documented=[...table.matchAll(/<td><code>([a-z0-9 ]+)<\/code><\/td>/g)].flatMap(m=>m[1].split(' '));assert.deepEqual(documented.sort(),[...names].sort());}
});
test('complex reference examples have independent analytic values',()=>{
 const cases=[['z^3-1',1,1,[-3,2]],['sin(z)',0,1,[0,Math.sinh(1)]],['log(z)',0,2,[Math.log(2),Math.PI/2]],['conj(z)',3,4,[3,-4]],['re(z)',3,4,[3,0]],['abs(z)',3,4,[5,0]],['pow(z,2)',3,4,[-7,24]],['norm(z)',3,4,[25,0]],['sqrt(z)',-4,0,[0,2]],['arg(z)',0,-1,[-Math.PI/2,0]]];
 for(const [f,x,y,expected] of cases){const actual=parseComplexExpression(f)(x,y);actual.forEach((v,i)=>assert.ok(Math.abs(v-expected[i])<1e-12,`${f}: ${actual}`));}
});
test('real reference multi-argument examples match independent values',()=>{
 for(const [f,expected] of [['max(0,sin(x))',0],['min(x,0,2)',-2],['clamp(x,-1,1)',-1],['hypot(x,y)',Math.sqrt(13)],['atan2(y,x)',Math.atan2(3,-2)],['mod(x,3)',1],['round(-1.5)',-1]])assert.ok(Math.abs(parseCurveExpression(f,['x','y'])({x:-2,y:3})-expected)<1e-12,f);
});
test('spatial tutorial and keyboard reference agree on explicit slider copying',()=>{
 const spatial=section('spatial-geometry'), shortcuts=readFileSync(new URL('../user-guide.html',import.meta.url),'utf8').split('id="shortcuts">')[1].split('</section>')[0];assert.equal((spatial.match(/href="user-guide.html#shortcuts"/g)||[]).length,2);assert.match(shortcuts,/Explicitly selected sliders are copied independently with new names/);assert.match(shortcuts,/显式选中的滑块会以新名称独立复制/);assert.match(shortcuts,/Unselected slider references remain bound to compatible destination sliders/);assert.match(shortcuts,/未选中的滑块仍绑定到目标文档中兼容的滑块/);assert.doesNotMatch(spatial+shortcuts,/not copied slider definitions|不复制滑块定义/);
});

test('both spatial tutorial languages describe shared planar singularity recovery',()=>{
 const spatial=section('spatial-geometry');assert.match(spatial,/dependent geometry disappears until the formula is valid again/);assert.match(spatial,/其依赖图形会隐藏，待公式重新有效时自动恢复/);assert.doesNotMatch(spatial,/An invalid planar dependent may prevent|若二维依赖对象无定义，共用滑块的更新可能被拒绝/);
 const examples=[...spatial.matchAll(/<pre data-spatial-example="([^"]+)"><code>(.*?)<\/code><\/pre>/gs)];assert.equal(examples.length,10);
 for(let i=0;i<5;i++){assert.equal(examples[i][1],examples[i+5][1]);assert.equal(examples[i][2],examples[i+5][2]);}
});
