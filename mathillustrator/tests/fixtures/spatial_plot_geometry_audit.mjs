import {add3DPlot} from '../../src/plot3d.mjs';
// Extend the legacy spatial atlas for exhaustive capability/lifecycle tests.
export function extendPlotGeometryAudit(scene){
 const f=scene.geometry;
 const sphere=add3DPlot(scene,'implicit3d',['x^2+y^2+z^2=1']);
 const graph=add3DPlot(scene,'surface3d',['x+y']);
 const curve=add3DPlot(scene,'parametricCurve3d',['cos(t)','sin(t)','t/3']);
 f.push({id:'auditTriangleCenter',type:'triangleCenter',refs:['g1','g2','g3'],centerKind:'centroid'},{id:'auditCurvePoint',type:'pointOnPlot',plotId:curve.id,parameters:[1]},
 {id:'auditGraphPoint',type:'pointOnPlot',plotId:graph.id,parameters:[0,0]},
 {id:'auditPlotIntersection',type:'linePlotIntersection',refs:['g12'],plotId:sphere.id,branch:1},
 {id:'auditPlotCircle',type:'plotSectionCircle',refs:['g14'],plotId:sphere.id},
 {id:'auditPlotSegment',type:'plotSectionSegment',refs:['g14'],plotId:graph.id},
 {id:'auditPlotTangent',type:'plotTangent',refs:['auditCurvePoint']},
 {id:'auditPlotNormal',type:'plotNormal',refs:['auditGraphPoint']},
 {id:'auditPlotPlane',type:'plotTangentPlane',refs:['auditGraphPoint']});
 return scene;
}
