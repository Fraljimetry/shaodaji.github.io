import {spatialSolidArity,spatialPolyhedralSection,spatialCurvedSection} from './geometry3d_solids.mjs?cut=round21530837480661241897950508057';
import {spatialTransformPoint,spatialTransformDerivedShape} from './geometry3d_transforms.mjs?cut=round21530837480661241897950508057';
import {spatialDistance,spatialAngle,spatialObjectMeasurementTypes,spatialReferenceMeasurement} from './geometry3d_measurements.mjs?cut=round21530837480661241897950508057';
import {spatialProjection,spatialRelatedLine,spatialLineIntersection,spatialLinePlaneIntersection,spatialPlaneIntersection,spatialCurvedIntersectionPoint,spatialPlaneSphereIntersection,spatialSphereIntersection,spatialAngleBisector,spatialRelatedPlane,spatialBisectorPlane,spatialCircleIntersectionPoint} from './geometry3d_relations.mjs?cut=round21530837480661241897950508057';
import {validSpatialConstraint,resolveSpatialConstraint} from './geometry3d_constraints.mjs?cut=round21530837480661241897950508057';
import {safeCoord3D,resolveSpatialConstruction,spatialCircumsphere,spatialTriangleCenter,spatialRegularPolygon,spatialQuadrilateral,spatialOrientedCircle,spatialConic,SPATIAL_CENTER_KINDS} from './geometry3d_constructions.mjs?cut=round21530837480661241897950508057';
export {safeCoord3D};
import {MAX_OBJECT_NAME_LENGTH,xmlTextSafe} from './object_naming.mjs?cut=round21530837480661241897950508057';
import {evaluateAlgebra,spatialFormulaNames} from './algebra.mjs?cut=round21530837480661241897950508057';
import {compileSpatialPlotPoint,spatialPlotPointDependencies,spatialPlotDifferential,spatialLinePlotIntersection,spatialPlanePlotSection} from './plot_geometry3d.mjs?cut=round21530837480661241897950508057';
import {createDependencyGraph} from './dependency_graph.mjs?cut=round21530837480661241897950508057';

// Spatial geometry uses the same reference vocabulary as the 2D model.
// Kept separate until the scene persistence and interaction contracts are ready.
export const GEOMETRY3D_TYPES=Object.freeze(['point','midpoint','triangleCenter','pointOnObject','pointOnPlot','linePlotIntersection','plotSectionSegment','plotSectionCircle','plotTangent','plotNormal','plotTangentPlane','segment','line','ray','arrow','triangle','polygon','plane','circle','sphere','circularArc','ellipse','parabola','hyperbola','polyline','bezier','spline','closedSpline','perpendicularFoot','parallelThrough','perpendicularThrough','normalPlane','lineIntersection','linePlaneIntersection','planeIntersection','lineSphereIntersection','lineCircleIntersection','planeSphereCircle','sphereSphereCircle','translatedPoint','reflectedPoint','rotatedPoint','dilatedPoint','axialReflection','pointReflection','invertedPoint','distanceMeasurement','angleMeasurement',...spatialObjectMeasurementTypes,'angleBisector','circleCircleIntersection','circumsphere','parallelPlane','perpendicularPlane','tangentPlane','bisectorPlane',...Object.keys(spatialSolidArity),'crossSection']);
const pointTypes=new Set(['circleCircleIntersection','point','midpoint','triangleCenter','pointOnObject','pointOnPlot','linePlotIntersection','perpendicularFoot','lineIntersection','linePlaneIntersection','lineSphereIntersection','lineCircleIntersection','translatedPoint','reflectedPoint','rotatedPoint','dilatedPoint','axialReflection','pointReflection','invertedPoint']);
export const spatialPointType=type=>pointTypes.has(type);
const lineTypes=new Set(['plotSectionSegment','plotTangent','plotNormal','angleBisector','line','ray','segment','arrow','parallelThrough','perpendicularThrough','normalPlane','planeIntersection']);
const branchTypes=new Set(['linePlotIntersection','circleCircleIntersection','lineSphereIntersection','lineCircleIntersection']);
const circleTypes=new Set(['plotSectionCircle','circle','planeSphereCircle','sphereSphereCircle']);
const planeTypes=new Set(['plotTangentPlane','plane','parallelPlane','perpendicularPlane','tangentPlane','bisectorPlane']);
const sphereTypes=new Set(['sphere','circumsphere']);
// Legacy disks were outlines; other existing filled constructions retain their defaults.
export const spatialFillable=type=>circleTypes.has(type)||sphereTypes.has(type)||planeTypes.has(type)||['triangle','polygon','crossSection'].includes(type)||Object.hasOwn(spatialSolidArity,type);
export const spatialFillEnabled=o=>spatialFillable(o.type)&&(o.fillEnabled??(!circleTypes.has(o.type)&&!sphereTypes.has(o.type)));
export const spatialFillColor=(o,ink='#000000')=>o.fillColor??o.color??ink;
const transformTypes=new Set(['translatedPoint','reflectedPoint','rotatedPoint','dilatedPoint','axialReflection','pointReflection']);
const transformableShapes=new Set(['segment','line','ray','arrow','triangle','polygon','plane','circle','sphere','circularArc','ellipse','parabola','hyperbola','polyline','bezier','spline','closedSpline',...lineTypes,...circleTypes,...planeTypes,...sphereTypes,...Object.keys(spatialSolidArity)]);
export const spatialTransformWholeType=type=>transformableShapes.has(type);
// Copy only explicit shape appearance, never identity, visibility or lock state.
export const spatialWholeTransformAppearance=source=>Object.fromEntries(['color','lineWidth','opacity','fillColor','fillEnabled','linePattern'].filter(k=>source[k]!==undefined).map(k=>[k,source[k]]));
const parameterizedTransforms=new Set(['rotatedPoint','dilatedPoint']);
const solidTypes=new Set([...sphereTypes,...Object.keys(spatialSolidArity)]);
const relationRefs={plotSectionSegment:[planeTypes],plotSectionCircle:[planeTypes],linePlotIntersection:[lineTypes],plotTangent:[new Set(['pointOnPlot'])],plotNormal:[new Set(['pointOnPlot'])],plotTangentPlane:[new Set(['pointOnPlot'])],crossSection:[new Set(Object.keys(spatialSolidArity)),planeTypes],axialReflection:[pointTypes,lineTypes],pointReflection:[pointTypes,pointTypes],invertedPoint:[pointTypes,sphereTypes],surfaceAreaMeasurement:[solidTypes],volumeMeasurement:[solidTypes],dihedralAngleMeasurement:[planeTypes,planeTypes],linePlaneAngleMeasurement:[lineTypes,planeTypes],angleBisector:[pointTypes,pointTypes,pointTypes],circleCircleIntersection:[circleTypes,circleTypes],circumsphere:[pointTypes,pointTypes,pointTypes,pointTypes],parallelPlane:[pointTypes,planeTypes],perpendicularPlane:[pointTypes,lineTypes],tangentPlane:[pointTypes,sphereTypes],bisectorPlane:[pointTypes,pointTypes],distanceMeasurement:[pointTypes,new Set([...pointTypes,...lineTypes,...planeTypes])],angleMeasurement:[pointTypes,pointTypes,pointTypes],translatedPoint:[pointTypes,new Set(['arrow'])],reflectedPoint:[pointTypes,planeTypes],rotatedPoint:[pointTypes,lineTypes],dilatedPoint:[pointTypes,pointTypes],lineSphereIntersection:[lineTypes,sphereTypes],lineCircleIntersection:[lineTypes,circleTypes],planeSphereCircle:[planeTypes,sphereTypes],sphereSphereCircle:[sphereTypes,sphereTypes],perpendicularFoot:[pointTypes,new Set([...lineTypes,...planeTypes])],parallelThrough:[pointTypes,lineTypes],perpendicularThrough:[pointTypes,lineTypes],normalPlane:[pointTypes,planeTypes],lineIntersection:[lineTypes,lineTypes],linePlaneIntersection:[lineTypes,planeTypes],planeIntersection:[planeTypes,planeTypes]};
export const spatialRelationArity=(type,first)=>type==='angleMeasurement'&&lineTypes.has(first)?2:Object.hasOwn(relationRefs,type)?relationRefs[type].length:0;
export function spatialRelationAccepts(type,index,parentType,first){if(type==='distanceMeasurement'&&planeTypes.has(first))return index<2&&planeTypes.has(parentType);if(type==='angleMeasurement'&&lineTypes.has(first))return index<2&&lineTypes.has(parentType);return Object.hasOwn(relationRefs,type)&&Boolean(relationRefs[type][index]?.has(parentType)||index===0&&transformTypes.has(type)&&transformableShapes.has(parentType));}
// Tool-level dispatch only: persisted construction types and reference order stay canonical.
const intersectionTools=Object.freeze({intersectionPoints:['lineIntersection','linePlaneIntersection','lineCircleIntersection','lineSphereIntersection','circleCircleIntersection'],intersectionCurve:['planeIntersection','planeSphereCircle','sphereSphereCircle']});
export function spatialIntersectionDispatch(mode,first,second){
 for(const type of Object.hasOwn(intersectionTools,mode)?intersectionTools[mode]:[]){
  if(spatialRelationAccepts(type,0,first)&&spatialRelationAccepts(type,1,second))return {type,reverse:false};
  if(spatialRelationAccepts(type,0,second)&&spatialRelationAccepts(type,1,first))return {type,reverse:true};
 }return null;
}
const reflectionModes=['reflectedPoint','axialReflection','pointReflection'];
export function spatialToolAccepts(mode,previous,parent){
 if(mode==='reflection')return previous.length===0?reflectionModes.some(t=>spatialRelationAccepts(t,0,parent)):previous.length===1&&reflectionModes.some(t=>spatialRelationAccepts(t,0,previous[0])&&spatialRelationAccepts(t,1,parent));
 if(mode==='distanceMeasurement')return previous.length===0?spatialRelationAccepts(mode,1,parent):previous.length===1&&(spatialRelationAccepts(mode,0,previous[0],previous[0])&&spatialRelationAccepts(mode,1,parent,previous[0])||spatialRelationAccepts(mode,0,parent,parent)&&spatialRelationAccepts(mode,1,previous[0],parent));
 if(mode==='angleMeasurement')return previous.length===0?pointTypes.has(parent)||lineTypes.has(parent)||planeTypes.has(parent):previous.length===1&&(lineTypes.has(previous[0])||planeTypes.has(previous[0]))?(lineTypes.has(parent)||planeTypes.has(parent)):spatialRelationAccepts(mode,previous.length,parent,previous[0]);
 if(!Object.hasOwn(intersectionTools,mode))return spatialRelationAccepts(mode,previous.length,parent);
 if(previous.length===1)return !!spatialIntersectionDispatch(mode,previous[0],parent);
 return previous.length===0&&intersectionTools[mode].some(type=>spatialRelationAccepts(type,0,parent)||spatialRelationAccepts(type,1,parent));
}
export const spatialToolArity=(mode,first)=>(mode==='reflection'||Object.hasOwn(intersectionTools,mode))?2:mode==='angleMeasurement'&&planeTypes.has(first)?2:spatialRelationArity(mode,first);
export function spatialToolCandidates(objects,mode,refs,parameter,values,plots=[]){
 if(mode==='reflection'){if(refs.length!==2)return [];const types=refs.map(id=>objects.find(o=>o.id===id)?.type),kind=reflectionModes.find(t=>spatialRelationAccepts(t,0,types[0])&&spatialRelationAccepts(t,1,types[1]));return kind?spatialRelationCandidates(objects,kind,refs,parameter,values,plots):[];}
 if(refs.length===1&&['normalPlane','tangentPlane'].includes(mode))return spatialRelationCandidates(objects,mode==='normalPlane'?'plotNormal':'plotTangentPlane',refs,parameter,values,plots);
 if(mode==='angleMeasurement'&&refs.length===2){const [a,b]=refs.map(id=>objects.find(o=>o.id===id)?.type);if(planeTypes.has(a)&&planeTypes.has(b))return spatialRelationCandidates(objects,'dihedralAngleMeasurement',refs,parameter,values,plots);if(lineTypes.has(a)&&planeTypes.has(b))return spatialRelationCandidates(objects,'linePlaneAngleMeasurement',refs,parameter,values,plots);if(planeTypes.has(a)&&lineTypes.has(b))return spatialRelationCandidates(objects,'linePlaneAngleMeasurement',[refs[1],refs[0]],parameter,values,plots);}
 if(mode==='distanceMeasurement'&&refs.length===2&&!pointTypes.has(objects.find(o=>o.id===refs[0])?.type)&&pointTypes.has(objects.find(o=>o.id===refs[1])?.type))refs=[refs[1],refs[0]];
 if(!Object.hasOwn(intersectionTools,mode))return spatialRelationCandidates(objects,mode,refs,parameter,values,plots);
 if(refs.length!==2)return [];
 const dispatch=spatialIntersectionDispatch(mode,...refs.map(id=>objects.find(o=>o.id===id)?.type));
 return dispatch?spatialRelationCandidates(objects,dispatch.type,dispatch.reverse?[refs[1],refs[0]]:refs,parameter,values,plots):[];
}
// Resolve plot-backed candidates together: preview and commit share one pass.
function resolvedPlotCandidates(objects,parentId,plotId,definitions,values,plots){
 if(!spatialRelationAccepts(definitions[0].type,0,objects.find(o=>o.id===parentId)?.type)||!plots.some(p=>p.id===plotId))return [];
 const ids=new Set(objects.map(o=>o.id));let n=1;
 const candidates=definitions.map(definition=>{while(ids.has(`g${n}`))n++;const id=`g${n++}`;ids.add(id);return {id,...definition,refs:[parentId],plotId};});
 const resolved=resolveGeometry3D([...objects,...candidates],values,null,plots);
 return candidates.filter(o=>resolved.get(o.id)).map(o=>({object:o,shape:resolved.get(o.id)}));
}
export function spatialPlotIntersectionCandidates(objects,lineId,plotId,values={},plots=[]){
 const candidates=resolvedPlotCandidates(objects,lineId,plotId,[0,1].map(branch=>({type:'linePlotIntersection',branch})),values,plots);
 return candidates.filter(({shape},i)=>!candidates.slice(0,i).some(p=>p.shape.xyz.every((v,k)=>v===shape.xyz[k]))).map(p=>p.object);
}
// Keep the persisted section type stable if its parent later degenerates.
export function spatialPlotSectionCandidates(objects,planeId,plotId,values={},plots=[]){
 return resolvedPlotCandidates(objects,planeId,plotId,['plotSectionSegment','plotSectionCircle'].map(type=>({type})),values,plots).map(p=>p.object);
}
// Resolve all currently available branches before committing a single history step.
export function spatialRelationCandidates(objects,type,refs,transformParameter,values={},plots=[]){
 if(!Object.hasOwn(relationRefs,type)||refs.length!==spatialRelationArity(type,objects.find(o=>o.id===refs[0])?.type)||new Set(refs).size!==refs.length||refs.some((id,i)=>!spatialRelationAccepts(type,i,objects.find(o=>o.id===id)?.type,objects.find(o=>o.id===refs[0])?.type))||parameterizedTransforms.has(type)&&!Number.isFinite(transformParameter))return [];
 const ids=new Set(objects.map(o=>o.id));let n=1;
 const candidates=(branchTypes.has(type)?[0,1]:[null]).map(branch=>{
  while(ids.has(`g${n}`))n++;const id=`g${n++}`;ids.add(id);
  const source=objects.find(o=>o.id===refs[0]);
  const whole=transformTypes.has(type)&&transformableShapes.has(source?.type);
  const appearance=whole?spatialWholeTransformAppearance(source):{};
  return {id,type:whole?source.type:type,...appearance,...(whole?{transform:type}:{}),refs:[...refs],...(branch===null?{}:{branch}),...(parameterizedTransforms.has(type)?{transformParameter}:{})};
 });
 const resolved=resolveGeometry3D([...objects,...candidates],values,null,plots);
 return candidates.filter(o=>resolved.get(o.id)).filter((o,i,all)=>!branchTypes.has(o.type)||!all.slice(0,i).some(p=>resolved.get(p.id).xyz.every((v,k)=>v===resolved.get(o.id).xyz[k])));
}
const validId=id=>typeof id==='string'&&id.length>0&&id.length<=128;
export function validateGeometry3D(objects,dependencyNames=null,values={}){
 if(!Array.isArray(objects))throw Error('Invalid spatial geometry collection.');
 const ids=new Set();
 for(const o of objects){
  if(!o||!validId(o.id)||ids.has(o.id)||!GEOMETRY3D_TYPES.includes(o.type))throw Error('Invalid spatial geometry object.');
  ids.add(o.id);
  if(o.closed!==undefined&&(o.type!=='bezier'||typeof o.closed!=='boolean'))throw Error('Invalid spatial Bézier closure flag.');
  if(o.type==='triangleCenter'?!SPATIAL_CENTER_KINDS.includes(o.centerKind):o.centerKind!==undefined)throw Error('Invalid triangle center kind.');
  if(o.solidKind!==undefined&&(o.type!=='regularSolid'||o.transform!==undefined||!['tetrahedron','cube','octahedron','dodecahedron','icosahedron'].includes(o.solidKind)))throw Error('Invalid regular solid kind.');
  if(o.name!==undefined&&(!xmlTextSafe(o.name)||!o.name.trim()||o.name.length>MAX_OBJECT_NAME_LENGTH))throw Error('Invalid spatial object name.');
  if(['hidden','showLabel','locked'].some(key=>o[key]!==undefined&&typeof o[key]!=='boolean'))throw Error('Invalid spatial visibility.');
  if(o.pointLabel!==undefined&&(!spatialPointType(o.type)||typeof o.pointLabel!=='string'||o.pointLabel.length>1000||!xmlTextSafe(o.pointLabel)))throw Error('Invalid spatial point label text.');
  if(o.pointLabelMode!==undefined&&(!spatialPointType(o.type)||!['plain','latex'].includes(o.pointLabelMode)))throw Error('Invalid spatial point label mode.');
  if(o.labelOffset!==undefined&&(!Array.isArray(o.labelOffset)||o.labelOffset.length!==2||!o.labelOffset.every(v=>Number.isFinite(v)&&Math.abs(v)<=300)))throw Error('Invalid spatial label offset.');
  const displayAllowed=!spatialPointType(o.type);
  if(o.displayLabel!==undefined&&(!displayAllowed||typeof o.displayLabel!=='string'||o.displayLabel.length>1000||!xmlTextSafe(o.displayLabel)))throw Error('Invalid spatial display label text.');
  if(o.displayLabelMode!==undefined&&(!displayAllowed||!['plain','latex'].includes(o.displayLabelMode)))throw Error('Invalid spatial display label mode.');
  if(o.color!==undefined&&(typeof o.color!=='string'||!/^#[0-9a-f]{6}$/i.test(o.color)))throw Error('Invalid spatial color.');
  if(o.fillColor!==undefined&&(!spatialFillable(o.type)||typeof o.fillColor!=='string'||!/^#[0-9a-f]{6}$/i.test(o.fillColor)))throw Error('Invalid spatial fill color.');
  if(o.fillEnabled!==undefined&&(!spatialFillable(o.type)||typeof o.fillEnabled!=='boolean'))throw Error('Invalid spatial fill flag.');
  if(o.pointShape!==undefined&&(!spatialPointType(o.type)||!['solid','empty','cross'].includes(o.pointShape)))throw Error('Invalid spatial point style.');
  if(o.linePattern!==undefined&&(spatialPointType(o.type)||!['solid','dashed','dotted'].includes(o.linePattern)))throw Error('Invalid spatial line style.');
  if(o.opacity!==undefined&&(!Number.isFinite(o.opacity)||o.opacity<0||o.opacity>1))throw Error('Invalid spatial opacity.');
  for(const [key,min,max] of [['pointSize',1,100],['lineWidth',.1,100]])if(o[key]!==undefined&&(!Number.isFinite(o[key])||o[key]<min||o[key]>max))throw Error('Invalid spatial size.');
  if(o.transform!==undefined){
   if(!transformableShapes.has(o.type)||!transformTypes.has(o.transform)||!Array.isArray(o.refs)||o.refs.length!==2||!o.refs.every(validId)||o.xyz!==undefined)throw Error('Invalid whole-object transformation.');
  }else if(o.type==='point'){
   if(o.refs!==undefined)throw Error('Invalid spatial point.');
   if(o.xyzExpr!==undefined){if(o.xyz!==undefined||!Array.isArray(o.xyzExpr)||o.xyzExpr.length!==3)throw Error('Invalid spatial formula point.');for(const name of spatialFormulaNames(o.xyzExpr,values,true))dependencyNames?.add(name);}
   else if(!safeCoord3D(o.xyz))throw Error('Invalid spatial point.');
  }else if(o.type==='pointOnPlot'){
   if(!Number.isSafeInteger(o.plotId)||o.plotId<1||o.refs!==undefined||o.xyz!==undefined||!Array.isArray(o.parameters)||![1,2].includes(o.parameters.length)||!o.parameters.every(Number.isFinite)||o.frameNormal!==undefined)throw Error('Invalid spatial plot constraint.');
  }else if(o.type==='pointOnObject'){
   if(!Array.isArray(o.refs)||o.refs.length!==1||!validId(o.refs[0])||o.xyz!==undefined)throw Error('Invalid constrained spatial point.');
  }else if(!Array.isArray(o.refs)||(o.type==='polytope'?(o.refs.length<4||o.refs.length>64||new Set(o.refs).size!==o.refs.length):['polygon','polyline','spline','closedSpline'].includes(o.type)?(o.refs.length<(o.type==='polyline'?2:3)||o.refs.length>128):o.type==='bezier'?o.refs.length!==4:o.refs.length!==(spatialSolidArity[o.type]||spatialRelationArity(o.type,objects.find(p=>p.id===o.refs[0])?.type)||(o.type==='sphere'&&(o.radius!==undefined||o.radiusExpr!==undefined)?1:['triangle','plane','circle','triangleCenter','circularArc','ellipse','parabola','hyperbola'].includes(o.type)?3:2)))||!o.refs.every(validId)||o.xyz!==undefined)throw Error('Invalid spatial references.');
  if(o.circleKind!==undefined&&(o.type!=='circle'||o.transform!==undefined||!['center','diameter'].includes(o.circleKind)))throw Error('Invalid spatial circle kind.');
  if(o.polygonKind!==undefined&&(o.type!=='polygon'||o.transform!==undefined||o.sides!==undefined||o.refs.length!==3||!['rectangle','parallelogram'].includes(o.polygonKind)))throw Error('Invalid spatial quadrilateral.');
  if(o.sides!==undefined&&(o.type!=='polygon'||o.transform!==undefined||o.refs.length!==3||!Number.isInteger(o.sides)||o.sides<3||o.sides>100))throw Error('Invalid spatial regular polygon.');
  if(o.length!==undefined&&(o.type!=='segment'||o.transform!==undefined||!Number.isFinite(o.length)||o.length<=0||o.length>=1e9))throw Error('Invalid spatial segment length.');
  if(o.fraction!==undefined&&(o.type!=='midpoint'||o.transform!==undefined||!Number.isFinite(o.fraction)||o.fraction<0||o.fraction>1))throw Error('Invalid segment division fraction.');
  if(o.fractionExpr!==undefined){if(o.type!=='midpoint'||o.transform!==undefined||o.fraction!==undefined||typeof o.fractionExpr!=='string')throw Error('Invalid spatial division formula.');for(const name of spatialFormulaNames([o.fractionExpr],values,true))dependencyNames?.add(name);}
  if(o.radiusExpr!==undefined){if(!(o.type==='sphere'||o.type==='circle'&&o.circleKind==='center')||o.transform!==undefined||o.radius!==undefined||typeof o.radiusExpr!=='string')throw Error('Invalid spatial radius formula.');for(const name of spatialFormulaNames([o.radiusExpr],values,true))dependencyNames?.add(name);}
  if(o.radius!==undefined&&(!(o.type==='sphere'||o.type==='circle'&&o.circleKind==='center')||o.transform!==undefined||!Number.isFinite(o.radius)||o.radius<=0||o.radius>=1e9))throw Error('Invalid spatial radius.');
  if(o.type!=='point'&&o.xyzExpr!==undefined)throw Error('Unexpected spatial coordinate formula.');
  if(branchTypes.has(o.type)?![0,1].includes(o.branch):o.branch!==undefined)throw Error('Invalid spatial intersection branch.');
  if(parameterizedTransforms.has(o.transform??o.type)){
   if(o.transformParameterExpr!==undefined){if(o.transformParameter!==undefined||typeof o.transformParameterExpr!=='string')throw Error('Invalid spatial transformation formula.');for(const name of spatialFormulaNames([o.transformParameterExpr],values,true))dependencyNames?.add(name);}
   else if(!Number.isFinite(o.transformParameter))throw Error('Invalid spatial transformation parameter.');
  }else if(o.transformParameter!==undefined||o.transformParameterExpr!==undefined)throw Error('Unexpected spatial transformation parameter.');
  if(!o.transform&&['linePlotIntersection','plotSectionSegment','plotSectionCircle'].includes(o.type)&&(!Number.isSafeInteger(o.plotId)||o.plotId<1))throw Error('Invalid spatial plot constraint parent.');
  if((o.transform||!['pointOnPlot','linePlotIntersection','plotSectionSegment','plotSectionCircle'].includes(o.type))&&o.plotId!==undefined)throw Error('Unexpected spatial plot reference.');
  if(!['pointOnObject','pointOnPlot'].includes(o.type)&&(o.parameters!==undefined||o.frameNormal!==undefined))throw Error('Unexpected spatial constraint parameters.');
  if(o.edgeOf!==undefined)throw Error('Spatial ownership is not supported yet.');
 }
 const graph=createDependencyGraph(objects,{ownership:false});
 const order=graph.dependencyOrder([...ids]);
 for(const o of objects)for(const [i,id] of (o.refs||[]).entries()){
  if(o.transform!==undefined){
   if(i===0?graph.byId.get(id).type!==o.type:!spatialRelationAccepts(o.transform,i,graph.byId.get(id).type))throw Error('Invalid whole-object transformation reference.');
  }else if(o.type==='pointOnObject'){
   if(!validSpatialConstraint(graph.byId.get(id).type,o.parameters,o.frameNormal))throw Error('Invalid spatial constraint parent or parameters.');
  }else if(Object.hasOwn(relationRefs,o.type)){
   if(!(['angleMeasurement','distanceMeasurement'].includes(o.type)?spatialRelationAccepts(o.type,i,graph.byId.get(id).type,graph.byId.get(o.refs[0]).type):relationRefs[o.type][i]?.has(graph.byId.get(id).type)))throw Error('Invalid spatial relation reference.');
  }else if(!pointTypes.has(graph.byId.get(id).type))throw Error('Spatial construction requires point references.');
 }
 return {graph,order};
}
/** Resolve a snapshot; null denotes a temporarily undefined construction. */
export function resolveGeometry3D(objects,values={},dependencyNames=null,plots=[]){
 const {graph,order}=validateGeometry3D(objects,dependencyNames,dependencyNames?values:{}),resolved=new Map();
 const plotsById=new Map(plots.map(p=>[p.id,p])),plotEvaluators=new Map(),registeredPlots=new Set();
 // One evaluator per parent in this immutable resolution pass. Never retain
 // closures across snapshots or slider changes.
 const definingPlot=id=>{
  const plot=plotsById.get(id);
  if(plot&&dependencyNames&&!registeredPlots.has(id)){
   for(const name of spatialPlotPointDependencies(plot,Object.keys(values)))dependencyNames.add(name);
   registeredPlots.add(id);
  }
  return plot;
 };
 for(const id of order){
  const o=graph.byId.get(id);
  let amount=o.transformParameter;
  if(o.transformParameterExpr!==undefined){try{amount=evaluateAlgebra(o.transformParameterExpr,values);}catch{resolved.set(id,null);continue;}}
  if(o.transform!==undefined){
   const source=graph.byId.get(o.refs[0]),shape=resolved.get(source.id),parent=resolved.get(o.refs[1]);
   let result=null;
   if(shape&&parent&&(lineTypes.has(o.type)&&!['line','ray','segment','arrow'].includes(o.type)||circleTypes.has(o.type)&&(o.type!=='circle'||source.circleKind!==undefined||source.transform&&!shape.definingPoints)||planeTypes.has(o.type)&&o.type!=='plane'||o.type==='circumsphere'||o.type==='sphere'&&(source.radius!==undefined||source.radiusExpr!==undefined||source.transform&&!shape.definingPoints))){
    result=spatialTransformDerivedShape(o.transform,shape,parent,amount);
   }else if(shape&&parent&&o.type==='regularSolid'){
    const vertices=shape.vertices.map(p=>spatialTransformPoint(o.transform,p,parent,amount)?.xyz);
    if(vertices.every(Boolean))result=resolveSpatialConstruction('polytope',vertices);
   }else if(shape&&parent){
    const points=(shape.definingPoints??source.refs.map(ref=>resolved.get(ref)?.xyz)).map(p=>spatialTransformPoint(o.transform,p,parent,amount)?.xyz);
    if(points.every(Boolean)){
     if(['circularArc','ellipse','parabola','hyperbola'].includes(o.type))result=spatialConic(o.type,points);
     else if((Object.hasOwn(spatialSolidArity,o.type)||['triangle','polygon','plane','circle','sphere','polyline','bezier','spline','closedSpline'].includes(o.type)))result=resolveSpatialConstruction(o.type,points);
     else {const [a,b]=points,delta=b.map((v,i)=>v-a[i]),length=Math.hypot(...delta);if(length)result={a,b,d:delta.map(v=>v/length),length,domain:o.type==='line'?'infinite':o.type==='ray'?'ray':'segment'};}
     if(result)result={...result,definingPoints:points,...(o.type==='bezier'?{closed:o.closed??shape.closed??false}:{})};
    }
   }
   resolved.set(id,result);continue;
  }
  if(o.type==='point'){let xyz=o.xyz;if(o.xyzExpr){try{xyz=o.xyzExpr.map(e=>evaluateAlgebra(e,values));}catch{xyz=null;}}resolved.set(id,safeCoord3D(xyz)?{xyz:[...xyz]}:null);continue;}
  if(o.type==='pointOnPlot'){
   let shape=null;
   try{const plot=definingPlot(o.plotId);if(plot){
    if(!plotEvaluators.has(plot.id))plotEvaluators.set(plot.id,compileSpatialPlotPoint(plot,values));
    shape=plotEvaluators.get(plot.id)?.(o.parameters)??null;
   }}catch{/* Temporarily undefined plot or parameter. */}
   resolved.set(id,shape);continue;
  }
  if(['plotSectionSegment','plotSectionCircle'].includes(o.type)){const plane=resolved.get(o.refs[0]);let result=null;try{const plot=definingPlot(o.plotId);if(plot){const section=plane&&spatialPlanePlotSection(plane,plot,values);if(section?.kind==='circle'&&o.type==='plotSectionCircle'){const {kind,...circle}=section;result=circle;}else if(section?.kind==='segment'&&o.type==='plotSectionSegment'){const {a,b}=section,delta=b.map((v,i)=>v-a[i]),length=Math.hypot(...delta);if(length>0&&Number.isFinite(length))result={a,b,d:delta.map(v=>v/length),length,domain:'segment'};}}}catch{}resolved.set(id,result);continue;}
  if(o.type==='linePlotIntersection'){const line=resolved.get(o.refs[0]);let result=null;try{const plot=definingPlot(o.plotId);if(plot){if(line)result=spatialLinePlotIntersection(line,plot,o.branch,values);}}catch{}resolved.set(id,result);continue;}
  if(['plotTangent','plotNormal','plotTangentPlane'].includes(o.type)){
   const point=graph.byId.get(o.refs[0]),plot=plotsById.get(point.plotId);let result=null;
   try{const d=resolved.get(point.id)&&spatialPlotDifferential(plot,point.parameters,values);if(d){if(o.type==='plotTangentPlane'&&d.normal)result={origin:d.origin,normal:d.normal};else {const direction=o.type==='plotTangent'?d.tangent:o.type==='plotNormal'?d.normal:null;if(direction)result={a:d.origin,d:direction,domain:'infinite'};}}}catch{/* Undefined differential. */}
   resolved.set(id,result);continue;
  }
  if(o.type==='pointOnObject'){
   const parent=graph.byId.get(o.refs[0]),shape=resolved.get(parent.id);
   resolved.set(id,resolveSpatialConstraint(parent.type,shape,shape?.definingPoints??parent.refs?.map(ref=>resolved.get(ref)?.xyz),o.parameters,o.frameNormal));continue;
  }
  if(Object.hasOwn(relationRefs,o.type)&&!['distanceMeasurement','angleMeasurement'].includes(o.type)){
   const parents=o.refs.map(ref=>resolved.get(ref)),[a,b,c]=parents;let shape=null;
   if(parents.every(Boolean)){
    if(o.type==='crossSection'){const type=graph.byId.get(o.refs[0]).type;shape=type==='cylinder'||type==='cone'?spatialCurvedSection(type,a,b):spatialPolyhedralSection(a,b);}
    else if(spatialObjectMeasurementTypes.includes(o.type))shape=spatialReferenceMeasurement(o.type,parents);
    else if(o.type==='invertedPoint'){const delta=a.xyz.map((v,i)=>v-b.center[i]),d=Math.hypot(...delta);if(d>0){const q=b.radius*(b.radius/d),xyz=delta.map((v,i)=>b.center[i]+v/d*q);if(safeCoord3D(xyz))shape={xyz};}}
    else if(transformTypes.has(o.type))shape=spatialTransformPoint(o.type,a.xyz,b,amount);
    else if(o.type==='perpendicularFoot')shape=spatialProjection(a.xyz,b,b.normal?'plane':'line');
    else if(o.type==='parallelThrough'||o.type==='perpendicularThrough'||o.type==='normalPlane')shape=spatialRelatedLine(a.xyz,b,({parallelThrough:'parallelLine',perpendicularThrough:'perpendicularLine',normalPlane:'normalPlane'})[o.type]);
    else if(o.type==='lineIntersection')shape=spatialLineIntersection(a,b);
    else if(o.type==='linePlaneIntersection')shape=spatialLinePlaneIntersection(a,b);
    else if(o.type==='planeIntersection')shape=spatialPlaneIntersection(a,b);
    else if(o.type==='angleBisector')shape=spatialAngleBisector(a.xyz,b.xyz,c.xyz);
    else if(o.type==='circumsphere')shape=spatialCircumsphere(parents.map(p=>p.xyz));
    else if(o.type==='bisectorPlane')shape=spatialBisectorPlane(a.xyz,b.xyz);
    else if(['parallelPlane','perpendicularPlane','tangentPlane'].includes(o.type))shape=spatialRelatedPlane(a.xyz,b,o.type);
    else if(o.type==='circleCircleIntersection')shape=spatialCircleIntersectionPoint(a,b,o.branch);
    else if(branchTypes.has(o.type))shape=spatialCurvedIntersectionPoint(a,b,o.type==='lineSphereIntersection'?'sphere':'circle',o.branch);
    else if(o.type==='planeSphereCircle'||o.type==='sphereSphereCircle'){const section=o.type==='planeSphereCircle'?spatialPlaneSphereIntersection(a,b):spatialSphereIntersection(a,b);if(section.kind==='circle'){const {kind,...circle}=section;shape=circle;}}
   }
   resolved.set(id,shape);continue;
  }
  if(o.type==='distanceMeasurement'){
   const [a,b]=o.refs.map(ref=>resolved.get(ref));
   if(a?.normal&&b?.normal){resolved.set(id,spatialReferenceMeasurement('planeDistance',[a,b]));continue;}
   if(!a?.xyz||!b){resolved.set(id,null);continue;}
   if(b.xyz){const value=spatialDistance(a.xyz,b.xyz);resolved.set(id,value===null?null:{value});continue;}
   const foot=spatialProjection(a.xyz,b,b.normal?'plane':'line')?.xyz;
   const value=foot&&spatialDistance(a.xyz,foot);
   resolved.set(id,Number.isFinite(value)?{value,anchor:a.xyz.map((v,i)=>v/2+foot[i]/2),measurementPoints:[a.xyz,foot]}:null);continue;
  }
  if(o.type==='angleMeasurement'&&o.refs.length===2){const parents=o.refs.map(ref=>resolved.get(ref));resolved.set(id,parents.every(Boolean)?spatialReferenceMeasurement('lineAngle',parents):null);continue;}
  const points=o.refs.map(ref=>resolved.get(ref)?.xyz),[a,b]=points;
  if(points.some(p=>!p)){resolved.set(id,null);continue;}
  if(o.type==='sphere'&&(o.radius!==undefined||o.radiusExpr!==undefined)){let radius=o.radius;try{if(o.radiusExpr!==undefined)radius=evaluateAlgebra(o.radiusExpr,values);}catch{radius=null;}resolved.set(id,Number.isFinite(radius)&&radius>0&&radius<1e9?{center:[...a],radius}:null);continue;}
  if(o.type==='circle'&&o.circleKind!==undefined){const shape=spatialOrientedCircle(points,o.circleKind);let radius=o.radius??shape?.radius;try{if(o.radiusExpr!==undefined)radius=evaluateAlgebra(o.radiusExpr,values);}catch{radius=null;}resolved.set(id,shape&&Number.isFinite(radius)&&radius>0&&((o.radius===undefined&&o.radiusExpr===undefined)||radius<1e9)?{...shape,radius}:null);continue;}
  if(o.type==='polygon'&&o.polygonKind!==undefined){resolved.set(id,spatialQuadrilateral(points,o.polygonKind));continue;}
  if(o.type==='polygon'&&o.sides!==undefined){resolved.set(id,spatialRegularPolygon(points,o.sides));continue;}
  if(o.type==='segment'&&o.length!==undefined){const delta=b.map((v,i)=>v-a[i]),n=Math.hypot(...delta);const d=n?delta.map(v=>v/n):null,end=d&&a.map((v,i)=>v+d[i]*o.length);resolved.set(id,end&&safeCoord3D(end)&&end.some((v,i)=>v!==a[i])?{a:[...a],b:end,d,length:o.length,domain:'segment',definingPoints:[[...a],end]}:null);continue;}
  if(['circularArc','ellipse','parabola','hyperbola'].includes(o.type)){resolved.set(id,spatialConic(o.type,points));continue;}
  if((Object.hasOwn(spatialSolidArity,o.type)||['triangle','polygon','plane','circle','sphere','polyline','bezier','spline','closedSpline'].includes(o.type))){const shape=resolveSpatialConstruction(o.type,points,o.solidKind);resolved.set(id,shape&&o.type==='bezier'?{...shape,closed:o.closed===true}:shape);continue;}
  if(o.type==='angleMeasurement'){
   const value=spatialAngle(a,b,points[2]);
   resolved.set(id,value===null?null:{value});continue;
  }
  if(o.type==='triangleCenter'){resolved.set(id,spatialTriangleCenter(points,o.centerKind));continue;}
  if(o.type==='midpoint'){
   let t=o.fraction??0.5;try{if(o.fractionExpr!==undefined)t=evaluateAlgebra(o.fractionExpr,values);}catch{t=null;}resolved.set(id,Number.isFinite(t)&&t>=0&&t<=1?{xyz:a.map((v,i)=>(1-t)*v+t*b[i])}:null);continue;
  }
  const delta=b.map((v,i)=>v-a[i]),length=Math.hypot(...delta);
  resolved.set(id,length===0?null:{a:[...a],b:[...b],d:delta.map(v=>v/length),length,domain:o.type==='line'?'infinite':o.type==='ray'?'ray':'segment'});
 }
 return resolved;
}

// One committed snapshot only. Content comparison handles in-place edits and
// history restoration; callers must treat resolved shapes as read-only.
// JSON normally collapses -0 to 0, and nonfinite numbers/undefined to
// null (or omits them). Preserve these distinctions in JSON-shaped model
// data and scalar values. Escape the reserved marker prefix in user strings.
const resolutionKey=value=>JSON.stringify(value,(_key,v)=>{
 if(typeof v==='number'&&(Object.is(v,-0)||!Number.isFinite(v)))return '\u0000number:'+(Object.is(v,-0)?'-0':String(v));
 if(v===undefined)return '\u0000undefined';
 if(typeof v==='string'&&v.startsWith('\u0000'))return '\u0000'+v;
 return v;
});
export function createSpatialResolutionCache(){
 let objectKey=null,scalarKey=null,result=null,names=null,valueKeys=null;
 return (objects,values={},plots=[])=>{
  const attached=objects.filter(o=>o.plotId!==undefined);
  const next=resolutionKey(attached.length?[objects,plots.filter(p=>attached.some(o=>o.plotId===p.id))]:objects);
  const sameObjects=next===objectKey;
  const dynamic= sameObjects ? names!==null : objects.some(o=>o.xyzExpr||o.transformParameterExpr||o.radiusExpr||o.fractionExpr||o.plotId!==undefined);
  const keys=dynamic?JSON.stringify(Object.keys(values).sort()):null;
  // Reuse dependency names only for the same geometry and parameter namespace.
  // Namespace changes can shadow constants, so they must force re-resolution.
  const signature=used=>used?resolutionKey([...used].map(name=>Object.hasOwn(values,name)?values[name]:undefined)):null;
  const sameNamespace=sameObjects&&keys===valueKeys;
  if(sameNamespace&&signature(names)===scalarKey)return result;
  const used=sameNamespace?names:dynamic?new Set():null;
  const resolved=resolveGeometry3D(objects,values,sameNamespace?null:used,plots);
  const scalars=signature(used);
  objectKey=next;scalarKey=scalars;valueKeys=keys;names=used;result=resolved;return resolved;
 };
}
// Infinite objects are displayed within the current world region; finite objects
// retain their actual endpoints. Slab clipping uses the resolved unit direction.
export function spatialLineEndpoints(line,bounds){
 if(!line?.d)return null;
 if(line.domain==='segment')return [line.a,line.b];
 let lo=line.domain==='ray'?0:-Infinity,hi=Infinity;
 for(const [i,axis] of ['x','y','z'].entries()){
  const a=line.a[i],d=line.d[i],min=bounds[axis+'Min'],max=bounds[axis+'Max'];
  if(d===0){if(a<min||a>max)return null;continue;}
  const u=(min-a)/d,v=(max-a)/d;
  lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v));
  if(lo>hi)return null;
 }
 return [lo,hi].map(t=>line.a.map((v,i)=>v+t*line.d[i]));
}
