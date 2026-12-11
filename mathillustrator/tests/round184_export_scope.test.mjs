import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const app=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
test('export menu offers exactly the six maintained formats, no legacy placeholders',()=>{
 const block=app.match(/function setupExport\(\)\{[\s\S]*?const opts=(\[[^;]+);/);
 assert.ok(block,'export options are defined inside setupExport');
 const formats=[...block[1].matchAll(/\['([^']+)','([^']+)',/g)].map(m=>m[2]);
 assert.deepEqual(formats,['svg','png','jpeg','webp','tikzcd','json']);
 for(const old of ['TikZ / PGF','PDF','Asymptote','GIF / video']) assert.ok(!block[1].includes(`['${old}'`),old);
});

import {imageExportState,isolatedRenderStatus,projectedArrow} from '../src/export_fidelity.mjs';
test('image export captures immutable settings and detects camera, viewport and dialog changes',()=>{
 const doc={settings:{background:'#ffffff',exportScale:2,exportTransparent:false,exportRegion:'viewport',page:'infinite'},scene3d:{options:{yaw:1,pitch:2,zoom:1}}},view={cx:0,cy:0,scale:48},size={w:800,h:600};
 const state=()=>imageExportState(doc,view,size,1,2,3),initial=state();
 doc.settings.exportTransparent=true;assert.equal(initial.transparent,false);assert.notEqual(state().signature,initial.signature);
 doc.settings.exportTransparent=false;assert.equal(state().signature,initial.signature);
 doc.scene3d.options.yaw=10;assert.notEqual(state().signature,initial.signature);doc.scene3d.options.yaw=1;
 size.w++;assert.notEqual(state().signature,initial.signature);size.w--;
 assert.notEqual(imageExportState(doc,view,size,1,2,4).signature,initial.signature);
});
test('export budget status is isolated from editor state even on failure',()=>{
 let limited=true;const run=fn=>isolatedRenderStatus(()=>limited,v=>limited=v,fn);
 assert.deepEqual(run(()=>42),{value:42,limited:false});assert.equal(limited,true);
 assert.throws(()=>run(()=>{throw Error('render failed');}),/render failed/);assert.equal(limited,true);
 limited=false;assert.deepEqual(run(()=>{limited=true;}),{value:undefined,limited:true});assert.equal(limited,false);
});
test('projected vector arrow geometry is shared and preserves width and cutoff',()=>{
 assert.equal(projectedArrow({start:[0,0],end:[.49,0]}),null);
 const ordinary=projectedArrow({start:[0,0],end:[10,0]});
 assert.deepEqual(ordinary.a,[0,0]);assert.deepEqual(ordinary.b,[10,0]);assert.equal(ordinary.width,1.5);
 assert.deepEqual(ordinary.left,[4,-2.4000000000000004]);assert.deepEqual(ordinary.right,[4,2.4000000000000004]);
 assert.deepEqual(ordinary.shaftEnd,[4.6,0]);
 const arrow=projectedArrow({start:[0,0],end:[0,10],width:6});assert.equal(arrow.width,6);assert.equal(arrow.left[1],3);assert.equal(arrow.right[1],3);assert.deepEqual(arrow.b,[0,10]);assert.deepEqual(arrow.shaftEnd,[0,3.7]);
});

test('3D projected arrow vertices exclude painter depth from SVG polygon coordinates',()=>{
 const arrow=projectedArrow({start:[400,300,-.8],end:[410,300,.9]});
 assert.deepEqual(arrow.a,[400,300]);
 assert.deepEqual(arrow.b,[410,300]);
 const vertices=[arrow.b,arrow.left,arrow.right];
 assert.ok(vertices.every(p=>p.length===2&&p.every(Number.isFinite)));
 assert.equal(vertices.map(p=>p.join(',')).join(' ').split(/[ ,]+/).length,6);
 assert.deepEqual(arrow,projectedArrow({start:[400,300],end:[410,300]}));
});

test('image export freshness includes projection, region and guide configuration',()=>{
 const doc={settings:{background:'#ffffff',exportScale:2,exportTransparent:false,exportRegion:'viewport',page:'infinite',plot3dEnabled:true,exportGuides:true},scene3d:{options:{yaw:1,pitch:2,zoom:1,projection:'orthographic',fixRegion:true,fixedBounds:{xMin:-1,xMax:1}}}},view={cx:0,cy:0,scale:48},size={w:800,h:600};
 const capture=()=>imageExportState(doc,view,size,1,2,3).signature,baseline=capture();
 for(const [target,key,value] of [[doc.scene3d.options,'projection','perspective'],[doc.scene3d.options,'fixRegion',false],[doc.scene3d.options.fixedBounds,'xMax',4],[doc.settings,'plot3dEnabled',false],[doc.settings,'exportGuides',false]]){
  const original=target[key];target[key]=value;assert.notEqual(capture(),baseline,key);target[key]=original;assert.equal(capture(),baseline,key);
 }
});

test('bilingual guide documents visible planar guides in image exports',()=>{
 const guide=readFileSync(new URL('../tutorial.html',import.meta.url),'utf8');
 assert.ok(guide.includes('visible Grid and Axes are included in image exports'));
 assert.ok(guide.includes('二维图像导出会保留已显示的网格和坐标轴'));
 assert.ok(!guide.includes('The editing grid and axes do not become part of exports.'));
});
