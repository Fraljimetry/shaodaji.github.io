import {spatialPlotPointRanges} from './plot_geometry3d.mjs?cut=round21530837480661241897950508057';
import {parseConstructor,submit2DAlgebra,displayCoordinate} from './construction_expression.mjs?cut=round21530837480661241897950508057';
import {evaluateAlgebra,scalarValues,spatialFormulaNames} from './algebra.mjs?cut=round21530837480661241897950508057';
import {validateGeometry3D,safeCoord3D,spatialRelationAccepts,spatialRelationArity,spatialTransformWholeType,spatialWholeTransformAppearance} from './geometry3d_model.mjs?cut=round21530837480661241897950508057';

// Spatial names are dimension-local. Existing unnamed toolbar objects retain
// their displayed ID as a reference; ambiguous legacy names never resolve silently.
export const spatialInputName=o=>identifier.test(o.name??'')?o.name:o.id;
const elementary=Object.freeze({Segment:'segment',FixedLength:'segment',Line:'line',Ray:'ray',Vector:'arrow',Midpoint:'midpoint',Divide:'midpoint',Triangle:'triangle',TriangleCenter:'triangleCenter',Polygon:'polygon',Rectangle:'polygon',Parallelogram:'polygon',RegularPolygon:'polygon',Tetrahedron:'tetrahedron',Cuboid:'cuboid',Prism:'prism',Pyramid:'pyramid',Cylinder:'cylinder',Cone:'cone',Polytope:'polytope',RegularSolid:'regularSolid',Plane:'plane',Circle:'circle',CenterCircle:'circle',DiameterCircle:'circle',CircularArc:'circularArc',Ellipse:'ellipse',Parabola:'parabola',Hyperbola:'hyperbola',Polyline:'polyline',Bezier:'bezier',Spline:'spline',ClosedSpline:'closedSpline',Sphere:'sphere'});
// Dispatch by persisted mathematical role, never by current resolved shape.
// The same definition remains valid when a parent temporarily degenerates.
const derived=Object.freeze({Intersect:['lineIntersection','linePlaneIntersection','planeIntersection','lineSphereIntersection','lineCircleIntersection','planeSphereCircle','sphereSphereCircle','circleCircleIntersection'],Foot:['perpendicularFoot'],Parallel:['parallelThrough','parallelPlane'],Normal:['normalPlane','plotNormal'],Tangent:['plotTangent'],Perpendicular:['perpendicularThrough'],AngleBisector:['angleBisector'],PerpendicularPlane:['perpendicularPlane'],BisectorPlane:['bisectorPlane'],Section:['crossSection'],TangentPlane:['tangentPlane','plotTangentPlane'],Circumsphere:['circumsphere'],Distance:['distanceMeasurement'],Angle:['angleMeasurement','dihedralAngleMeasurement','linePlaneAngleMeasurement'],Volume:['volumeMeasurement'],SurfaceArea:['surfaceAreaMeasurement']});
const transforms=Object.freeze({Translate:'translatedPoint',Reflect:'reflectedPoint',Rotate:'rotatedPoint',Dilate:'dilatedPoint',AxialReflection:'axialReflection',PointReflection:'pointReflection',Invert:'invertedPoint'});
const parameterized=new Set(['rotatedPoint','dilatedPoint']);
const branched=new Set(['lineSphereIntersection','lineCircleIntersection','circleCircleIntersection']);
const identifier=/^[A-Za-z][A-Za-z0-9_]*$/;
// Quoted references identify persisted IDs exactly, including imported IDs
// that are not algebraic identifiers or collide with another object's name.
function spatialReference(objects,arg){
 if(typeof arg==='string'&&arg.startsWith('"')){
  let id;try{id=JSON.parse(arg);}catch{throw Error('Invalid quoted spatial reference.');}
  const parent=objects.find(o=>o.id===id);if(parent)return parent;
  throw Error('Unknown spatial reference: '+arg);
 }
 if(!identifier.test(arg??''))throw Error('Expected a spatial reference: '+arg);
 const matches=objects.filter(o=>spatialInputName(o)===arg||o.id===arg);
 if(matches.length!==1)throw Error((matches.length?'Ambiguous':'Unknown')+' spatial reference: '+arg);
 return matches[0];
}
function derivedDefinition(kind,parents,options){
 const candidates=derived[kind];
 const accepts=(type,items)=>spatialRelationArity(type,items[0]?.type)===items.length&&items.every((o,i)=>spatialRelationAccepts(type,i,o.type,items[0]?.type));
 let refs=parents,type=candidates.find(t=>accepts(t,refs));
 // Intersections with heterogeneous roles have a canonical kernel order.
 // Preserve same-role order, which can determine branch orientation.
 if(!type&&['Intersect','Distance','Angle'].includes(kind)&&parents.length===2){refs=[...parents].reverse();type=candidates.find(t=>accepts(t,refs));}
 if(!type)throw Error('Invalid spatial reference roles for '+kind+'.');
 const keys=Object.keys(options);
 if(branched.has(type)){
  if(keys.length!==1||!Object.hasOwn(options,'branch')||![0,1].includes(options.branch))throw Error('Specify branch=0 or branch=1 for this spatial intersection.');
 }else if(keys.length)throw Error('This spatial constructor does not accept options.');
 return {type,refs:refs.map(o=>o.id),...(branched.has(type)?{branch:options.branch}:{})};
}
function parseSpatialDefinition(objects,rhs,values,plots=[]){
 const {kind,args,options}=parseConstructor(/^\([\s\S]*\)$/.test(rhs)?`Point${rhs}`:rhs);
 let candidate;
 if(kind==='Point'){
  if(Object.keys(options).length)throw Error('This spatial constructor does not accept options.');
  if(args.length!==3)throw Error('A spatial point needs three coordinate expressions.');
  const names=spatialFormulaNames(args,values);
  if(names.size)candidate={type:'point',xyzExpr:args};
  else {const xyz=args.map(expr=>evaluateAlgebra(expr));if(!safeCoord3D(xyz))throw Error('Invalid spatial coordinates.');candidate={type:'point',xyz};}
 }else{
  if(['PlotSectionSegment','PlotSectionCircle'].includes(kind)){const [reference,plotReference]=args,id=Number(plotReference),parent=spatialReference(objects,reference),type=kind==='PlotSectionSegment'?'plotSectionSegment':'plotSectionCircle';if(args.length!==2||!spatialRelationAccepts(type,0,parent.type)||! /^[1-9]\d*$/.test(plotReference??'')||!plots.some(p=>p.id===id&&['surface3d','implicit3d'].includes(p.kind))||Object.keys(options).length)throw Error('Invalid spatial plot constraint parent.');return {type,refs:[parent.id],plotId:id};}
  if(kind==='IntersectPlot'){const [reference,plotReference]=args,id=Number(plotReference),parent=spatialReference(objects,reference);if(args.length!==2||!spatialRelationAccepts('linePlotIntersection',0,parent.type)||! /^[1-9]\d*$/.test(plotReference??'')||!plots.some(p=>p.id===id&&['surface3d','implicit3d','parametricCurve3d'].includes(p.kind))||Object.keys(options).length!==1||![0,1].includes(options.branch))throw Error('Invalid spatial plot constraint parent.');return {type:'linePlotIntersection',refs:[parent.id],plotId:id,branch:options.branch};}
  if(kind==='PointOnPlot'){
   const [reference,...coordinates]=args;const id=Number(reference),parent=plots.find(p=>p.id===id),ranges=spatialPlotPointRanges(parent);
   if(!/^[1-9]\d*$/.test(reference??'')||!ranges||coordinates.length!==ranges.length||Object.keys(options).length)throw Error('Invalid spatial plot constraint parent.');
   const parameters=coordinates.map(e=>evaluateAlgebra(e));
   if(parameters.some((v,i)=>!Number.isFinite(v)||v<ranges[i][0]||v>ranges[i][1]))throw Error('Invalid constraint parameter.');
   return {type:'pointOnPlot',plotId:id,parameters};
  }
  if(kind==='PointOnObject'){
   const [reference,...coordinates]=args;
   const parent=spatialReference(objects,reference);
   const keys=Object.keys(options),frameKeys=['nx','ny','nz'];
   if(keys.length&&(keys.length!==3||!frameKeys.every(k=>Object.hasOwn(options,k)&&typeof options[k]==='number')))throw Error('This spatial constructor does not accept options.');
   return {type:'pointOnObject',refs:[parent.id],parameters:coordinates.map(e=>evaluateAlgebra(e)),...(keys.length?{frameNormal:frameKeys.map(k=>options[k])}:{})};
  }
  if(!Object.hasOwn(elementary,kind)&&!Object.hasOwn(derived,kind)&&!Object.hasOwn(transforms,kind))throw Error('Unsupported spatial constructor: '+kind);
  const parents=args.map(arg=>spatialReference(objects,arg));
  if(Object.hasOwn(transforms,kind)){
   const type=transforms[kind];
   if(parents.length!==2||!parents.every((o,i)=>spatialRelationAccepts(type,i,o.type)))throw Error('Invalid spatial transformation references.');
   const keys=Object.keys(options);let parameter,parameterExpr;
   if(parameterized.has(type)){
    if(keys.length!==1||!Object.hasOwn(options,'amount')||!['number','string'].includes(typeof options.amount))throw Error('Specify a transformation amount.');
    const formula=String(options.amount);
    if(spatialFormulaNames([formula],values).size)parameterExpr=formula;
    else parameter=evaluateAlgebra(formula);
   }else if(keys.length)throw Error('This spatial constructor does not accept options.');
   const whole=spatialTransformWholeType(parents[0].type);
   return {type:whole?parents[0].type:type,...(whole?{transform:type}:{}),refs:parents.map(o=>o.id),...(parameterized.has(type)?(parameterExpr!==undefined?{transformParameterExpr:parameterExpr}:{transformParameter:parameter}):{})};
  }
  if(Object.hasOwn(derived,kind))return derivedDefinition(kind,parents,options);
  if(kind==='Divide'){
   if(!['number','string'].includes(typeof options.fraction))throw Error('Specify a segment division fraction.');
   const formula=String(options.fraction);
   if(parents.length!==2||Object.keys(options).length!==1)throw Error('Invalid segment division references.');
   if(spatialFormulaNames([formula],values).size)return {type:'midpoint',refs:parents.map(o=>o.id),fractionExpr:formula};
   const fraction=evaluateAlgebra(formula);
   if(parents.length!==2||Object.keys(options).length!==1||typeof fraction!=='number'||!Number.isFinite(fraction)||fraction<0||fraction>1)throw Error('Invalid segment division fraction.');
   candidate={type:'midpoint',refs:parents.map(o=>o.id),fraction};
  }else if(kind==='Sphere'&&Object.hasOwn(options,'radius')){
   if(parents.length!==1||Object.keys(options).length!==1||!['number','string'].includes(typeof options.radius))throw Error('Sphere requires a center and positive radius.');
   const formula=String(options.radius);
   if(spatialFormulaNames([formula],values).size)return {type:"sphere",refs:[parents[0].id],radiusExpr:formula};
   const radius=evaluateAlgebra(formula);
   if(!Number.isFinite(radius)||radius<=0||radius>=1e9)throw Error('Invalid sphere radius.');
   candidate={type:'sphere',refs:[parents[0].id],radius};
  }else if(kind==='FixedLength'||kind==='Segment'&&Object.hasOwn(options,'length')){
   if(parents.length!==2||Object.keys(options).length!==1||!['number','string'].includes(typeof options.length))throw Error('Specify a start, direction point and length.');
   const length=evaluateAlgebra(String(options.length));if(!Number.isFinite(length)||length<=0||length>=1e9)throw Error('Invalid spatial segment length.');
   candidate={type:'segment',refs:parents.map(o=>o.id),length};
  }else if(['CenterCircle','DiameterCircle'].includes(kind)){
   if(parents.length!==3||Object.keys(options).some(k=>k!=='radius'||kind!=='CenterCircle'))throw Error('Specify three defining points.');
   candidate={type:'circle',refs:parents.map(o=>o.id),circleKind:kind==='CenterCircle'?'center':'diameter'};
   if(Object.hasOwn(options,'radius')){const formula=String(options.radius);if(spatialFormulaNames([formula],values).size)candidate.radiusExpr=formula;else{const radius=evaluateAlgebra(formula);if(!Number.isFinite(radius)||radius<=0||radius>=1e9)throw Error('Invalid circle radius.');candidate.radius=radius;}}
  }else if(['Rectangle','Parallelogram'].includes(kind)){
   if(parents.length!==3||Object.keys(options).length)throw Error('Specify three defining points.');
   candidate={type:'polygon',refs:parents.map(o=>o.id),polygonKind:kind.toLowerCase()};
  }else if(kind==='RegularPolygon'){
   if(parents.length!==3||Object.keys(options).length!==1||!Number.isInteger(options.sides)||options.sides<3||options.sides>100)throw Error('Specify a center, vertex, plane point and 3–100 sides.');
   candidate={type:'polygon',refs:parents.map(o=>o.id),sides:options.sides};
  }else if(kind==='TriangleCenter'){if(Object.keys(options).some(k=>k!=='centerKind'))throw Error('Unsupported triangle center option.');candidate={type:'triangleCenter',refs:parents.map(o=>o.id),centerKind:options.centerKind??'centroid'};}
  else if(kind==='RegularSolid'){if(Object.keys(options).some(k=>k!=='kind'))throw Error('Unsupported regular solid option.');candidate={type:'regularSolid',refs:parents.map(o=>o.id),solidKind:options.kind??'icosahedron'};}
  else {if(Object.keys(options).length)throw Error('This spatial constructor does not accept options.');candidate={type:elementary[kind],refs:parents.map(o=>o.id)};}
 }
 return candidate;
}
export function submit3DAlgebra(doc,source){
 const text=String(source).trim();
 if(!text)throw Error('Enter an Algebra construction.');
 if(/^(?:[A-Za-z][A-Za-z0-9_]*\s*=\s*)?Slider\s*\(/i.test(text))return submit2DAlgebra(doc,text);
 if(!doc.scene3d)throw Error('Spatial scene is missing.');
 const objects=doc.scene3d.geometry??[];
 if(!Array.isArray(objects))throw Error('Spatial geometry collection is missing.');
 if(objects.length>=1000)throw Error('Spatial geometry limit reached.');
 const assignment=text.match(/^([A-Za-z][A-Za-z0-9_]*)\s*=\s*([\s\S]+)$/);
 const explicit=assignment?.[1],rhs=assignment?assignment[2]:text;
 const occupied=new Set([...objects.flatMap(o=>[o.id,spatialInputName(o)]),...(doc.algebra?.sliders??[]).map(s=>s.name)]);
 // Reserve ID-shaped names to avoid ambiguity when a future toolbar object is added.
 if(explicit&&(occupied.has(explicit)||/^g[1-9]\d*$/.test(explicit)))throw Error('Spatial name is reserved or already in use.');
 const candidate=parseSpatialDefinition(objects,rhs,scalarValues(doc),doc.scene3d.plots??[]);
 const ids=new Set(objects.map(o=>o.id));let n=1;while(ids.has(`g${n}`)||occupied.has(`g${n}`))n++;
 const id=`g${n}`;
 const appearance=candidate.transform?spatialWholeTransformAppearance(objects.find(o=>o.id===candidate.refs[0])):{};
 const object={id,...candidate,...appearance,...(explicit?{name:explicit}:{})};
 validateGeometry3D([...objects,object]);
 // A valid definition may be temporarily degenerate. Keep its identity and
 // let the existing resolver propagate/recover undefined geometry.
 if(doc.scene3d.geometry===undefined)doc.scene3d.geometry=objects;
 objects.push(object);
 return object;
}
export function submitAlgebra(doc,source){
 return doc.settings.plot3dEnabled===true?submit3DAlgebra(doc,source):submit2DAlgebra(doc,source);
}

// Use the exact numeric representation in the editable definition. No display
// rounding can leak back into the mathematical document.
export function spatialConstructionExpression(doc,o,{fullPrecision=true}={}){
 if(o.type==='point'&&o.transform!==undefined)return null;
 if(o.type==='pointOnPlot')return `PointOnPlot(${[o.plotId,...(o.parameters??[])].join(', ')})`;
 if(o.type==='point')return `(${(o.xyzExpr??o.xyz).map(fullPrecision?String:displayCoordinate).join(', ')})`;
 const kind=!o.transform&&o.circleKind?(o.circleKind==='center'?'CenterCircle':'DiameterCircle'):!o.transform&&o.polygonKind?(o.polygonKind==='rectangle'?'Rectangle':'Parallelogram'):!o.transform&&o.type==='polygon'&&o.sides!==undefined?'RegularPolygon':!o.transform&&o.type==='segment'&&o.length!==undefined?'FixedLength':o.type==='midpoint'&&(o.fraction!==undefined||o.fractionExpr!==undefined)?'Divide':!o.transform&&o.type==='plotSectionSegment'?'PlotSectionSegment':!o.transform&&o.type==='plotSectionCircle'?'PlotSectionCircle':o.type==='linePlotIntersection'?'IntersectPlot':o.type==='pointOnObject'?'PointOnObject':Object.keys(transforms).find(k=>transforms[k]===(o.transform??o.type))??Object.keys(elementary).find(k=>elementary[k]===o.type)??Object.keys(derived).find(k=>derived[k].includes(o.type));
 if(!kind)return null;
 const objects=doc.scene3d.geometry;
 const names=o.refs.map(id=>{
  const parent=objects.find(x=>x.id===id);if(!parent)return null;
  const name=spatialInputName(parent);
  const unique=ref=>objects.filter(x=>spatialInputName(x)===ref||x.id===ref).length===1;
  return identifier.test(name)&&unique(name)?name:unique(id)&&identifier.test(id)?id:JSON.stringify(id);
 });
 return names.every(Boolean)?`${kind}(${[...names,...(o.type==='linePlotIntersection'?[String(o.plotId),`branch=${o.branch}`]:[]),...(!o.transform&&['plotSectionSegment','plotSectionCircle'].includes(o.type)?[String(o.plotId)]:[]),...(o.type==='pointOnObject'?[...(o.parameters??[]).map(String),...(o.frameNormal??[]).map((v,i)=>`${['nx','ny','nz'][i]}=${v}`)]:[]),...(o.type==='midpoint'&&(o.fraction!==undefined||o.fractionExpr!==undefined)?[`fraction=${o.fractionExpr!==undefined?JSON.stringify(o.fractionExpr):o.fraction}`]:[]),...(['sphere','circle'].includes(o.type)&&!o.transform&&(o.radius!==undefined||o.radiusExpr!==undefined)?[`radius=${o.radiusExpr!==undefined?JSON.stringify(o.radiusExpr):o.radius}`]:[]),...(!o.transform&&o.type==='polygon'&&o.sides!==undefined?[`sides=${o.sides}`]:[]),...(!o.transform&&o.type==='segment'&&o.length!==undefined?[`length=${o.length}`]:[]),...(o.type==='triangleCenter'?[`centerKind=${JSON.stringify(o.centerKind??'centroid')}`]:[]),...(o.type==='regularSolid'&&!o.transform?[`kind=${JSON.stringify(o.solidKind??'icosahedron')}`]:[]),...(branched.has(o.type)?[`branch=${o.branch}`]:[]),...(parameterized.has(o.transform??o.type)?[`amount=${o.transformParameterExpr??o.transformParameter}`]:[])].join(', ')})`:null;
}
export function applySpatialConstructionExpression(doc,id,source){
 const objects=doc.scene3d.geometry;
 const index=objects.findIndex(o=>o.id===id),old=objects[index];
 if(!old||spatialConstructionExpression(doc,old)===null)throw Error('Unsupported spatial expression edit.');
 const candidate=parseSpatialDefinition(objects,String(source).trim(),scalarValues(doc),doc.scene3d.plots??[]);
 if(candidate.type!==old.type)throw Error('Spatial expression must preserve the object type.');
 const next={...old,...candidate};
 for(const key of ['transform','transformParameter','transformParameterExpr','solidKind','frameNormal','plotId','radius','radiusExpr','fraction','fractionExpr','length','sides','polygonKind','circleKind'])if(!Object.hasOwn(candidate,key))delete next[key];
 if(candidate.type==='point')delete next[candidate.xyzExpr?'xyz':'xyzExpr'];
 const snapshot=objects.slice();snapshot[index]=next;
 validateGeometry3D(snapshot);
 if(candidate.type==='point')delete old[candidate.xyzExpr?'xyz':'xyzExpr'];
 for(const key of ['transform','transformParameter','transformParameterExpr','solidKind','frameNormal','plotId','radius','radiusExpr','fraction','fractionExpr','length','sides','polygonKind','circleKind'])if(!Object.hasOwn(candidate,key))delete old[key];
 Object.assign(old,candidate);
 return old;
}
