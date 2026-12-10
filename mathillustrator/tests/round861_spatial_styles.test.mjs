import test from 'node:test';
import assert from 'node:assert/strict';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit3DAlgebra as add} from '../src/construction_expression3d.mjs';
import {captureSpatialSelection,pasteSpatialSelection} from '../src/spatial_clipboard.mjs';
import {validateGeometry3D} from '../src/geometry3d_model.mjs';
test('spatial styles survive project and clipboard, with planar width bounds',()=>{
 const d=newDoc();for(const s of ['A=(0,0,0)','B=(2,0,0)','s=Segment(A,B)'])add(d,s);
 const [a,b,line]=d.scene3d.geometry; a.pointShape='cross';b.pointShape='empty';line.linePattern='dotted';line.lineWidth=100;
 validateDoc(JSON.parse(JSON.stringify(d)));
 const ids=pasteSpatialSelection(d,captureSpatialSelection(d,[a.id,b.id,line.id]));
 const copies=ids.map(id=>d.scene3d.geometry.find(o=>o.id===id));
 assert(copies.some(o=>o.pointShape==='cross'));assert(copies.some(o=>o.pointShape==='empty'));assert(copies.some(o=>o.linePattern==='dotted'&&o.lineWidth===100));
 for(const attrs of [{lineWidth:100.1},{pointShape:'cross'},{linePattern:'invalid'}])assert.throws(()=>validateGeometry3D(d.scene3d.geometry.map(o=>o.id===line.id?{...o,...attrs}:o)));
 assert.throws(()=>validateGeometry3D([{...a,linePattern:'dotted'}]));
});
