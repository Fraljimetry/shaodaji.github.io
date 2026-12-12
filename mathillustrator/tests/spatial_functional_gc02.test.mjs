import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newDoc,validateDoc} from '../src/model.mjs';
import {GEOMETRY3D_TYPES,resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {captureSpatialMixedSelection,pasteSpatialMixedSelection} from '../src/spatial_clipboard.mjs';
import {spatialConstructionExpression,applySpatialConstructionExpression} from '../src/construction_expression3d.mjs';
import {spatialLockedIds,spatialTranslationPlan} from '../src/spatial_interaction.mjs';
import {extendPlotGeometryAudit} from './fixtures/spatial_plot_geometry_audit.mjs';
function fixture(){const d=JSON.parse(readFileSync(new URL('./fixtures/spatial_properties_audit.json',import.meta.url)));d.scene3d.geometry.push({id:'auditPolytope',type:'polytope',refs:['g1','g2','g3','g4']},{id:'auditRegularSolid',type:'regularSolid',solidKind:'dodecahedron',refs:['g1','g2','g3']});d.scene3d.geometry.push(
 {"id":"auditcircularArc","type":"circularArc","refs":["g1","g2","g3"],"hidden":true},
 {"id":"auditellipse","type":"ellipse","refs":["g1","g2","g3"],"hidden":true},
 {"id":"auditparabola","type":"parabola","refs":["g4","g1","g2"],"hidden":true},
 {"id":"audithyperbola","type":"hyperbola","refs":["g5","g2","g6"],"hidden":true},
 {"id":"auditpolyline","type":"polyline","refs":["g1","g2","g3","g4"],"hidden":true},
 {"id":"auditbezier","type":"bezier","refs":["g1","g2","g3","g4"],"hidden":true},
 {"id":"auditspline","type":"spline","refs":["g1","g2","g3","g4"],"hidden":true},
 {"id":"auditclosedSpline","type":"closedSpline","refs":["g1","g2","g6","g3"],"hidden":true},
 {"id":"auditinvertedPoint","type":"invertedPoint","refs":["g8","g17"],"hidden":true}
 );extendPlotGeometryAudit(d.scene3d);return d;}
const reps=d=>[...new Map([...d.scene3d.geometry].reverse().map(o=>[o.type,o])).values()];
for(const type of GEOMETRY3D_TYPES)test(`${type}: clipboard closure, persistence, lock and applicable expression edit`,()=>{
 const d=fixture(),o=reps(d).find(o=>o.type===type);assert.ok(o);const before=resolveGeometry3D(d.scene3d.geometry,{},null,d.scene3d.plots).get(o.id);assert.ok(before);
 Object.assign(o,{locked:true,hidden:true,showLabel:false,opacity:.37,color:'#123456'});
 assert.ok(spatialLockedIds(d.scene3d.geometry,[],d.scene3d.plots).has(o.id));assert.equal(spatialTranslationPlan(d.scene3d.geometry,o.id),null);
 const target=newDoc(),clip=captureSpatialMixedSelection(d,[o.id],[]),{geometry:[id],plots}=pasteSpatialMixedSelection(target,clip);const loaded=validateDoc(JSON.parse(JSON.stringify(target)));const copy=loaded.scene3d.geometry.find(x=>x.id===id);
 assert.equal(copy.type,type);for(const k of ['locked','hidden','showLabel','opacity','color','solidKind','branch','parameters','transform'])assert.deepEqual(copy[k],o[k],k);
 if(o.plotId!==undefined)assert.ok(plots.includes(copy.plotId));
 assert.deepEqual(resolveGeometry3D(loaded.scene3d.geometry,{},null,loaded.scene3d.plots).get(id),before);
 const expr=spatialConstructionExpression(d,o);if(expr!==null){const old=structuredClone(o);applySpatialConstructionExpression(d,o.id,expr);assert.deepEqual(o,old);}
});
