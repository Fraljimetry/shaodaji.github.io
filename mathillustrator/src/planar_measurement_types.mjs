// Persistent planar annotations, distinct from geometry and read-only properties.
export const planarMeasurementSources=Object.freeze({
 areaMeasurement:['polygon','rectangle','parallelogram','regularPolygon','circle','circleThrough3','ellipse'],
 perimeterMeasurement:['polygon','rectangle','parallelogram','regularPolygon','circle','circleThrough3'],
 arcLengthMeasurement:['circularArc'],
 slopeMeasurement:['segment','fixedLength','line','ray','arrow','perpBisector','angleBisector','parallelThrough','perpendicularThrough','tangentCircle','plotTangent','plotNormal']
});
export const planarMeasurementTypes=Object.freeze(['distanceMeasurement',...Object.keys(planarMeasurementSources)]);
export const planarMeasurementCommands=Object.freeze({Distance:'distanceMeasurement',Area:'areaMeasurement',Perimeter:'perimeterMeasurement',ArcLength:'arcLengthMeasurement',Slope:'slopeMeasurement'});
export const planarMeasurementAccepts=(type,source)=>!!planarMeasurementSources[type]?.includes(source?.type);
