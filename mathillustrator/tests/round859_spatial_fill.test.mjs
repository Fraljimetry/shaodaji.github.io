import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialFillable,spatialFillEnabled,spatialFillColor,validateGeometry3D} from '../src/geometry3d_model.mjs';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit3DAlgebra as add} from '../src/construction_expression3d.mjs';
import {captureSpatialSelection,pasteSpatialSelection} from '../src/spatial_clipboard.mjs';
test('legacy fill defaults and capability boundaries',()=>{
 for(const type of ['triangle','polygon','plane','tetrahedron','cylinder','cone','crossSection'])assert.equal(spatialFillEnabled({type}),true,type);
 for(const type of ['circle','planeSphereCircle','sphereSphereCircle','sphere','circumsphere']){assert.equal(spatialFillable(type),true);assert.equal(spatialFillEnabled({type}),false);assert.equal(spatialFillEnabled({type,fillEnabled:true}),true);}
 for(const type of ['point','segment'])assert.equal(spatialFillable(type),false,type);
 assert.equal(spatialFillColor({color:'#123456'}),'#123456');assert.equal(spatialFillColor({color:'#123456',fillColor:'#abcdef'}),'#abcdef');
});
test('independent fill survives validation and clipboard; invalid attributes rejected',()=>{
 const d=newDoc();for(const s of ['A=(0,0,0)','B=(2,0,0)','C=(0,2,0)','T=Triangle(A,B,C)'])add(d,s);
 const o=d.scene3d.geometry.at(-1);Object.assign(o,{color:'#123456',fillColor:'#abcdef',fillEnabled:false,opacity:.5});
 validateDoc(JSON.parse(JSON.stringify(d)));const [id]=pasteSpatialSelection(d,captureSpatialSelection(d,[o.id]));const copy=d.scene3d.geometry.find(x=>x.id===id);
 for(const k of ['color','fillColor','fillEnabled','opacity'])assert.equal(copy[k],o[k]);
 for(const attrs of [{fillColor:'red'},{fillEnabled:1}])assert.throws(()=>validateGeometry3D(d.scene3d.geometry.map(x=>x.id===id?{...x,...attrs}:x)));
 assert.throws(()=>validateGeometry3D([{id:'g1',type:'point',xyz:[0,0,0],fillEnabled:true}]));
});
