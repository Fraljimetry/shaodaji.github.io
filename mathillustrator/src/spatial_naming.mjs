import {formatAutomaticName} from './object_naming.mjs?cut=round21530837480661241897950508057';

/** Spatial presentation aliases: preserve internal constructor types and stored names. */
export function spatialAutomaticName(type,id,convention){
 const aliases={plotSectionSegment:'intersectionLine',plotSectionCircle:'intersectionCircle',linePlotIntersection:'intersection',pointOnPlot:'pointOnObject',plotTangent:'tangentLine',plotNormal:'surfaceNormal',plotTangentPlane:'tangentPlane',lineIntersection:'intersection',linePlaneIntersection:'intersection',lineSphereIntersection:'intersection',lineCircleIntersection:'intersection',circleCircleIntersection:'intersection',planeIntersection:'intersectionLine',planeSphereCircle:'intersectionCircle',sphereSphereCircle:'intersectionCircle',distanceMeasurement:'distance',angleMeasurement:'angle',surfaceAreaMeasurement:'surfaceArea',volumeMeasurement:'volume',dihedralAngleMeasurement:'dihedralAngle',linePlaneAngleMeasurement:'linePlaneAngle',translatedPoint:'translation',rotatedPoint:'rotation',reflectedPoint:'reflection',dilatedPoint:'dilation',invertedPoint:'sphereInversion',arrow:'vector'};
 return formatAutomaticName(aliases[type]??type,id,convention);
}
