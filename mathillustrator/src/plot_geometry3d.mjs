import {parse3D,spatialPlotParameterNames} from './plot3d.mjs?cut=round48182592770965313038240614751';
import {compileRegionCondition,inRegion} from './region_condition.mjs?cut=round48182592770965313038240614751';
import {createDependencyGraph} from './dependency_graph.mjs?cut=round48182592770965313038240614751';

// Typed scene references distinguish numeric plot IDs from string geometry IDs.
// Plot-backed points carry a typed parent reference, not a synthetic geometry ID.
export function spatialReferenceKey(kind,id){
 if(kind==='plot'&&Number.isSafeInteger(id)&&id>0)return `plot:${id}`;
 if(kind==='geometry'&&typeof id==='string'&&id.length>0&&id.length<=128)return `geometry:${id}`;
 throw Error('Invalid spatial reference.');
}
export function spatialReferenceGraph(scene){
 const plots=(scene.plots??[]).map(p=>({id:spatialReferenceKey('plot',p.id),source:p}));
 const geometry=(scene.geometry??[]).map(o=>({id:spatialReferenceKey('geometry',o.id),source:o,refs:[...(o.refs??[]).map(id=>spatialReferenceKey('geometry',id)),...(o.plotId!==undefined?[spatialReferenceKey('plot',o.plotId)]:[])]}));
 const graph=createDependencyGraph([...plots,...geometry],{ownership:false});
 graph.dependencyOrder([...graph.byId.keys()]);
 return graph;
}
// Direct evaluation at intrinsic parameters. The plotting box and strict region
// condition define admissible points; camera and rendering quality do not.
// Implicit surfaces and vector fields have no intrinsic point parameterization.
export function spatialPlotPointRanges(plot){
 return plot?.kind==='surface3d'?[[plot.bounds.xMin,plot.bounds.xMax],[plot.bounds.yMin,plot.bounds.yMax]]:
 plot?.kind==='parametricCurve3d'?[[plot.tMin,plot.tMax]]:
 plot?.kind==='parametric3d'?[[plot.uMin,plot.uMax],[plot.vMin,plot.vMax]]:null;
}
// Both constrained points and differentials use the same mathematical evaluator.
// Clipping controls admissibility of the point, not smoothness of the underlying
// parameterization. Derivative probes still respect intrinsic parameter bounds.
function prepareSpatialPlotPoint(plot,values){
 const ranges=spatialPlotPointRanges(plot);
 if(!ranges)return null;
 if(ranges.some(([a,b])=>!Number.isFinite(a)||!Number.isFinite(b)||a>=b))throw Error('Invalid spatial plot parameter range.');
 const evaluate=parse3D(plot,null,false,values),condition=compileRegionCondition(plot.regionCondition,3);
 const bounds=['x','y','z'].map(axis=>[plot.bounds[axis+'Min'],plot.bounds[axis+'Max']]);
 const mathematical=parameters=>{
  if(!Array.isArray(parameters)||parameters.length!==ranges.length||parameters.some((v,i)=>!Number.isFinite(v)||v<ranges[i][0]||v>ranges[i][1]))return null;
  const xyz=evaluate(...parameters);
  return Array.isArray(xyz)&&xyz.length===3&&xyz.every(Number.isFinite)?xyz:null;
 };
 const visible=parameters=>{
  const xyz=mathematical(parameters);
  if(!xyz||xyz.some((v,i)=>v<bounds[i][0]||v>bounds[i][1])||!inRegion(condition,...xyz))return null;
  return {xyz:[...xyz]};
 };
 return {ranges,mathematical,visible};
}
export function compileSpatialPlotPoint(plot,values={}){
 return prepareSpatialPlotPoint(plot,values)?.visible??null;
}
export function spatialPlotPointDependencies(plot,sliderNames){
 return spatialPlotParameterNames(plot,sliderNames);
}

// Analytic recognition uses the evaluator's lexical and precedence rules.
// A bounded polynomial in at most three formal variables (degree <= 2).
import {curveExpressionTokens} from './plot_modes.mjs?cut=round48182592770965313038240614751';
const constant=n=>new Map([[0,n]]);
const coeff=(p,k)=>p.get(k)??0;
const sum=(a,b,scale=1)=>{const p=new Map(a);for(const [k,v] of b)p.set(k,coeff(p,k)+scale*v);return p;};
const scalePoly=(a,s)=>new Map([...a].map(([k,v])=>[k,v*s]));
const scalar=p=>[...p].every(([k,v])=>k===0||v===0);
const degree=k=>(k%4)+(Math.floor(k/4)%4)+Math.floor(k/16);
function multiply(a,b){const p=new Map();for(const [i,x] of a)for(const [j,y] of b){if(x===0||y===0)continue;const k=i+j;if(degree(i)+degree(j)>2)return null;p.set(k,coeff(p,k)+x*y);}return p;}
function analyticPolynomial(source,variables,values={},trig=false){
 const tokens=curveExpressionTokens(source,[...variables,...Object.keys(values)]);let i=0;
 const formal=trig?['cos','sin']:variables;
 const variable=name=>new Map([[4**formal.indexOf(name),1]]);
 function atom(){const t=tokens[i++];if(!t)return null;
  if(t.kind==='+'||t.kind==='-'){const p=expr(3);return p&&scalePoly(p,t.kind==='-'?-1:1);}
  if(t.kind==='('){const p=expr(0);return tokens[i++]?.kind===')'?p:null;}
  if(t.kind==='num')return constant(t.value);
  if(t.kind!=='word')return null;
  if(trig&&formal.includes(t.value)){if(tokens[i++]?.kind!=='('||tokens[i++]?.value!=='t'||tokens[i++]?.kind!==')')return null;return variable(t.value);}
  if(!trig&&variables.includes(t.value))return variable(t.value);
  if(Object.hasOwn(values,t.value)&&Number.isFinite(values[t.value]))return constant(values[t.value]);
  if(t.value==='pi')return constant(Math.PI);if(t.value==='e')return constant(Math.E);if(t.value==='phi')return constant((1+Math.sqrt(5))/2);
  return null;
 }
 const priority={'+':1,'-':1,'*':2,'/':2,'^':4};
 function expr(min){let a=atom();if(!a)return null;while(i<tokens.length){const t=tokens[i],implied=['num','word','('].includes(t.kind),op=implied?'*':t.kind,p=priority[op];if(p===undefined||p<min)break;if(!implied)i++;const b=expr(op==='^'?p:p+1);if(!b)return null;
  if(op==='+')a=sum(a,b);else if(op==='-')a=sum(a,b,-1);else if(op==='*')a=multiply(a,b);else if(op==='/')a=scalar(b)&&coeff(b,0)!==0?scalePoly(a,1/coeff(b,0)):null;else a=scalar(b)&&[0,1,2].includes(coeff(b,0))?(coeff(b,0)===0?constant(1):coeff(b,0)===1?a:multiply(a,a)):null;
  if(!a||[...a.values()].some(v=>!Number.isFinite(v)))return null;
 }return a;}
 const p=expr(0);return p&&i===tokens.length&&[...p.values()].every(Number.isFinite)?p:null;
}
const affine=p=>p&&[...p].every(([k,v])=>degree(k)<2||v===0);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>{const n=Math.hypot(...a);return n>0&&Number.isFinite(n)?a.map(x=>x/n):null;};
/** Recognize a mathematical carrier, not the visible subset. Consumers MUST
 * enforce bounds, regionCondition and parameter domains when constructing.
 * Conservative syntax subset; no mesh fitting or tolerance-based shape fitting.
 * Coefficients use the same floating-point number system as the evaluator. */
export function recognizeSpatialPlotCarrier(plot,values={}){
 try{
  const active=Object.fromEntries([...spatialPlotParameterNames(plot,Object.keys(values))].map(k=>[k,values[k]]));
  parse3D(plot,null,false,values); // reject invalid source before recognition
  const poly=(s,vars,trig=false)=>analyticPolynomial(s,vars,active,trig);
  const domain={bounds:{...plot.bounds},regionCondition:plot.regionCondition??'',...(plot.kind==='parametricCurve3d'?{tMin:plot.tMin,tMax:plot.tMax}:{})};
  const result=shape=>({...shape,domain});
  if(plot.kind==='surface3d'){
   const p=poly(plot.a,['x','y']);if(!affine(p))return null;
   const normal=unit([-coeff(p,1),-coeff(p,4),1]);return normal?result({kind:'plane',point:[0,0,coeff(p,0)],normal}):null;
  }
  if(plot.kind==='implicit3d'){
   const parts=plot.a.split('=');if(parts.length>2)return null;
   const a=poly(parts[0],['x','y','z']),b=poly(parts[1]??'0',['x','y','z']);if(!a||!b)return null;
   const p=sum(a,b,-1),linear=[1,4,16].map(k=>coeff(p,k));
   if(affine(p)){const normal=unit(linear),axis=linear.findIndex(v=>Math.abs(v)===Math.max(...linear.map(Math.abs)));if(!normal)return null;const point=[0,0,0];point[axis]=-coeff(p,0)/linear[axis];return point.every(Number.isFinite)?result({kind:'plane',point,normal}):null;}
   const q=coeff(p,2);if(q===0||q!==coeff(p,8)||q!==coeff(p,32)||[5,17,20].some(k=>coeff(p,k)!==0))return null;
   const center=linear.map(v=>-v/q/2),c=coeff(p,0)/q,r2=dot(center,center)-c;
   // Reject ill-conditioned cancellation instead of manufacturing a tiny sphere.
   if(!Number.isFinite(r2)||r2<=0||r2<=64*Number.EPSILON*Math.max(dot(center,center),Math.abs(c)))return null;
   return result({kind:'sphere',center,radius:Math.sqrt(r2)});
  }
  if(plot.kind!=='parametricCurve3d'||!Number.isFinite(plot.tMin)||!Number.isFinite(plot.tMax)||plot.tMin>=plot.tMax)return null;
  const mode=plot.coordinateSystem??'cartesian',span=plot.tMax-plot.tMin;
  if(mode==='cartesian'){
   const components=[plot.a,plot.b,plot.c],ps=components.map(s=>poly(s,['t']));
   if(ps.every(affine)){const at=parse3D(plot,null,false,values),a=at(plot.tMin),b=at(plot.tMax);if([...a,...b].every(Number.isFinite)&&Math.hypot(...b.map((x,i)=>x-a[i]))>0)return result({kind:'segment',a,b});return null;}
   const cs=components.map(s=>poly(s,['t'],true));if(!cs.every(affine)||Math.abs(span-2*Math.PI)>32*Number.EPSILON*2*Math.PI)return null;
   const center=cs.map(p=>coeff(p,0)),u=cs.map(p=>coeff(p,1)),v=cs.map(p=>coeff(p,4));
   const r=dot(u,u);if(!(r>0)||!Number.isFinite(r)||r!==dot(v,v)||dot(u,v)!==0)return null;
   const normal=unit(cross(u,v));return normal?result({kind:'circle',center,radius:Math.sqrt(r),normal}):null;
  }
  if(mode==='cylindrical'){
   const [r,theta,z]=[plot.a,plot.b,plot.c].map(s=>poly(s,['t']));if(!r||!theta||!z||!scalar(r)||!scalar(z)||!affine(theta))return null;
   const radius=Math.abs(coeff(r,0)),turn=Math.abs(coeff(theta,1)*span);
   if(radius>0&&Math.abs(turn-2*Math.PI)<=32*Number.EPSILON*2*Math.PI)return result({kind:'circle',center:[0,0,coeff(z,0)],radius,normal:[0,0,1]});
  }
  return null;
 }catch{return null;}
}

// Pick a valid intrinsic parameter tuple from a rendered hit. The mesh is
// only a visibility/depth hint: coordinates always come from the expression.
// A bounded grid plus local refinement can miss very narrow or oscillatory
// branches. Failure leaves the existing construction untouched.
export function findSpatialPlotParameters(plot,values,camera,target,{previous=null,depth=null,tolerance=10,occluded=()=>false}={}){
 const ranges=spatialPlotPointRanges(plot);if(!ranges||!Array.isArray(target)||target.length!==2||!target.every(Number.isFinite)||!Number.isFinite(tolerance)||tolerance<=0)return null;
 let evaluate;try{evaluate=compileSpatialPlotPoint(plot,values);}catch{return null;}
 const dims=ranges.length,steps=dims===1?128:24;
 const initial=ranges.map(([a,b])=>(b-a)/steps);let best=null;
 const consider=parameters=>{
  let point;try{point=evaluate(parameters);}catch{return;}if(!point)return;
  const p=camera.project(point.xyz);if(!p||!p.every(Number.isFinite)||occluded(p))return;
  const distance=Math.hypot(p[0]-target[0],p[1]-target[1]);
  const depthError=Number.isFinite(depth)?Math.abs(p[2]-depth):0;
  // Prefer the indicated visible branch when its screen error is comparable.
  const score=distance+Math.min(4,depthError*4);
  if(!best||score<best.score||score===best.score&&p[2]>best.depth)best={parameters:[...parameters],score,distance,depth:p[2]};
 };
 const seedValid=Array.isArray(previous)&&previous.length===dims&&previous.every(Number.isFinite);
 if(seedValid){consider(previous);for(let i=-2;i<=2;i++)for(let j=dims===1?0:-2;j<=(dims===1?0:2);j++){const offsets=[i,j];consider(previous.map((v,k)=>Math.max(ranges[k][0],Math.min(ranges[k][1],v+offsets[k]*initial[k]))));}}
 else for(let i=0;i<=steps;i++)for(let j=0;j<=(dims===1?0:steps);j++){const indexes=[i,j];consider(ranges.map(([a,b],k)=>a+(b-a)*indexes[k]/steps));}
 if(!best)return null;
 let delta=[...initial];
 for(let k=0;k<24;k++){const before=best.score,center=best.parameters;for(let i=-1;i<=1;i++)for(let j=dims===1?0:-1;j<=(dims===1?0:1);j++){const offsets=[i,j];consider(center.map((v,l)=>Math.max(ranges[l][0],Math.min(ranges[l][1],v+offsets[l]*delta[l]))));}if(best.score>=before)delta=delta.map(d=>d/2);}
 return best.distance<=tolerance?best.parameters:null;
}

// Numerical differential of the mathematical parameterization, independent of
// mesh density. Compare two step sizes and opposing one-sided slopes; reject
// unresolved singularities and corners rather than invent a tangent.
export function spatialPlotDifferential(plot,parameters,values={}){
 const prepared=prepareSpatialPlotPoint(plot,values),origin=prepared?.visible(parameters)?.xyz;
 if(!origin)return null;
 const {ranges,mathematical}=prepared;
 const partials=[];
 for(let i=0;i<ranges.length;i++){
  const [lo,hi]=ranges[i],t=parameters[i],h=Math.min((hi-lo)/16,1e-4*Math.max(1,Math.abs(t)));
  if(!(h>0))return null;
  const sample=d=>{const p=[...parameters];p[i]+=d;return mathematical(p);};
  const slope=(a,b,step)=>a.map((v,j)=>(v-b[j])/step);
  const close=(a,b)=>Math.hypot(...a.map((v,j)=>v-b[j]))<=.002*Math.max(1e-8,Math.hypot(...a),Math.hypot(...b));
  const left=sample(-h),right=sample(h),l2=sample(-h/2),r2=sample(h/2);let d;
  if(left&&right&&l2&&r2){const a=slope(origin,l2,h/2),b=slope(r2,origin,h/2);d=slope(r2,l2,h);if(!close(a,b)||!close(d,slope(right,left,2*h)))return null;}
  else if(right&&r2&&t-h<lo){d=slope(r2,origin,h/2);if(!close(d,slope(right,origin,h)))return null;}
  else if(left&&l2&&t+h>hi){d=slope(origin,l2,h/2);if(!close(d,slope(origin,left,h)))return null;}
  else return null;
  if(!d.every(Number.isFinite)||Math.hypot(...d)<1e-9)return null;
  partials.push(d);
 }
 if(partials.length===1)return {origin,tangent:unit(partials[0])};
 const normal=cross(unit(partials[0]),unit(partials[1]));
 return Math.hypot(...normal)>1e-7?{origin,normal:unit(normal)}:null;
}

// Isolated intersections of a native line/ray/segment with a recognized plot.
// Preserve analytic branch numbers before applying either operand's clipping.
// No sampled mesh intersections or infinite intersection loci are fabricated.
import {spatialLinePlaneIntersection,spatialLineIntersection,spatialCurvedIntersectionPoint,spatialPlaneIntersection,spatialPlaneSphereIntersection} from './geometry3d_relations.mjs?cut=round48182592770965313038240614751';
export function spatialLinePlotIntersection(line,plot,branch=0,values={}){
 if(![0,1].includes(branch))return null;
 const carrier=recognizeSpatialPlotCarrier(plot,values);if(!carrier)return null;
 try{
  let p=null;
  if(carrier.kind==='plane'&&branch===0)p=spatialLinePlaneIntersection(line,{origin:carrier.point,normal:carrier.normal});
  if(carrier.kind==='sphere'||carrier.kind==='circle')p=spatialCurvedIntersectionPoint(line,carrier,carrier.kind,branch);
  if(carrier.kind==='segment'&&branch===0){const delta=carrier.b.map((v,i)=>v-carrier.a[i]),length=Math.hypot(...delta);if(length>0)p=spatialLineIntersection(line,{a:carrier.a,d:delta.map(v=>v/length),length,domain:'segment'});}
  if(!p)return null;
  const bounds=carrier.domain.bounds;
  if(p.xyz.some((v,i)=>{const axis=['x','y','z'][i];return !Number.isFinite(v)||v<bounds[axis+'Min']||v>bounds[axis+'Max'];}))return null;
  return inRegion(compileRegionCondition(carrier.domain.regionCondition,3),...p.xyz)?p:null;
 }catch{return null;}
}

// Analytic sections of a native plane with a plotted plane or sphere.
// A plane–plane intersection is a segment in the finite plotting box.
// A sphere section is returned only if the entire circle lies in the box.
// Arbitrary region predicates and clipped circular arcs require a separate
// representation; never silently extend a section outside the plotted domain.
export function spatialPlanePlotSection(plane,plot,values={}){
 const carrier=recognizeSpatialPlotCarrier(plot,values);if(!carrier||carrier.domain.regionCondition.trim())return null;
 const {bounds}=carrier.domain,axes=['x','y','z'];
 if(carrier.kind==='plane'){
  const line=spatialPlaneIntersection(plane,{origin:carrier.point,normal:carrier.normal});if(!line)return null;
  let lo=-Infinity,hi=Infinity;
  for(let i=0;i<3;i++){
   const a=line.a[i],d=line.d[i],min=bounds[axes[i]+'Min'],max=bounds[axes[i]+'Max'];
   if(d===0){if(a<min||a>max)return null;continue;}
   const u=(min-a)/d,v=(max-a)/d;lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v));
  }
  if(!Number.isFinite(lo)||!Number.isFinite(hi)||hi<=lo)return null;
  const a=line.a.map((v,i)=>v+lo*line.d[i]),b=line.a.map((v,i)=>v+hi*line.d[i]);
  return [...a,...b].every(Number.isFinite)?{kind:'segment',a,b}:null;
 }
 if(carrier.kind==='sphere'){
  const section=spatialPlaneSphereIntersection(plane,carrier);if(section.kind!=='circle')return null;
  for(let i=0;i<3;i++){
   const extent=section.radius*Math.hypot(...section.normal.filter((_,j)=>j!==i)),center=section.center[i];
   if(center-extent<bounds[axes[i]+'Min']||center+extent>bounds[axes[i]+'Max'])return null;
  }
  return section;
 }
 return null;
}
