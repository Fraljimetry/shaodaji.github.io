import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit3DAlgebra} from '../src/construction_expression3d.mjs';
import {resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {scalarValues} from '../src/algebra.mjs';
const html=readFileSync(new URL('../expression-reference.html',import.meta.url),'utf8');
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
test('Public tutorial documents spatial plot dependencies and keeps plot input separate from geometry Expression',()=>{
 const chapter=id=>html.split(`<section class="chapter" id="${id}">`)[1].split('</section>')[0];
 const spatial=chapter('spatial-geometry').replace(/<wbr\s*\/?>/g, ''),properties=chapter('construction-expressions');
 for(const command of ['PointOnPlot(1,0.5)','PointOnPlot(1,0.5,0.2)','Tangent(P)','TangentPlane(P)','Normal(P)','IntersectPlot(L,1,branch=0)','PlotSectionCircle(Q,1)','PlotSectionSegment(Q,1)'])assert.ok(spatial.split(command).length-1>=2,command);
 assert.match(spatial,/Plots themselves cannot be transformed using geometry tools/);
 assert.match(spatial,/绘图本身不能使用几何变换工具/);
 assert.match(properties,/for plots in either dimension, use the dedicated mathematical input fields/);
 assert.doesNotMatch(properties,/plotted function, or|2D plot definitions|选择二维点、函数|二维绘图定义/);
});
test('Consolidated Geometry guidance uses visible tools and construction methods in both languages',()=>{
 const chapter=id=>html.split(`<section class="chapter" id="${id}">`)[1].split('</section>')[0];
 const geometry=readFileSync(new URL('../geometry-reference.html',import.meta.url),'utf8'),spatial=chapter('spatial-geometry'),properties=chapter('construction-expressions');
 assert.match(geometry,/Segment offers Set length; Angle offers Set angle in 2D/);
 assert.match(geometry,/线段可设置长度；二维角工具可设置角度/);
 assert.match(spatial,/Sphere method offers center–point, center–radius or four points/);
 assert.match(spatial,/球工具选首点后可选择中心与点、中心与半径或四点法/);
 assert.match(properties,/Intersection points for discrete results, Intersection curve for lines or circles, and Cross-section for solid sections/);
 assert.match(properties,/离散交点使用交点工具，直线或圆交集使用交线工具，立体截面使用截面工具/);
 assert.doesNotMatch(properties,/use Plot constructions|explicit curve-intersection tools|在绘图构造中选择/);
});
