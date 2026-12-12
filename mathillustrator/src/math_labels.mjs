/** Local-first MathJax SVG labels. No HTML/foreignObject or remote fonts in exports.
 * Legacy objects remain plain until explicitly opted into textMode:'latex'.
 * A bounded LRU avoids expensive repeat typesetting during pan/drag/export.
 */
const CACHE_LIMIT=256;
const cache=new Map();
let nextMathInstance=0;
const FORBIDDEN=/\\(?:href|url|require|includegraphics|html|class|style|cssId|cssClass|bbox|unicode|newcommand|def|let|write|input|verb|special)\b/i;
export function checkLatexSource(source){
 if(typeof source!=='string'||source.length>2000||!source.trim())throw Error('LaTeX label must contain 1–2000 characters.');
 if(FORBIDDEN.test(source))throw Error('This LaTeX command is not allowed in drawing labels.');
 if(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(source))throw Error('Unsupported control character in LaTeX label.');
 return source;
}
export function mathReady(){return typeof window!=='undefined'&&typeof window.MathJax?.tex2svg==='function';}
function compile(source){
 checkLatexSource(source);
 if(!mathReady())throw Error('Local math renderer is not ready. Check that MathJax loaded.');
 if(cache.has(source)){const value=cache.get(source);cache.delete(source);cache.set(source,value);return value;}
 const container=window.MathJax.tex2svg(source,{display:false});
 if(container.querySelector('[data-mjx-error],merror'))throw Error('LaTeX syntax or command error. Correct the label before applying.');
 const svg=container.querySelector('svg');if(!svg)throw Error('LaTeX could not be converted into vector SVG.');
 const parts=svg.getAttribute('viewBox')?.trim().split(/[\s,]+/).map(Number);
 if(!parts||parts.length!==4||parts.some(n=>!Number.isFinite(n))||parts[2]<=0||parts[3]<=0)throw Error('Math SVG geometry is invalid.');
 // MathJax SVG uses 1000 units per em; its local font cache includes glyph paths.
 const template=svg.cloneNode(true);
 const elements=[template,...template.querySelectorAll('*')];
 const ids=new Set(elements.slice(1).filter(e=>e.hasAttribute('id')).map(e=>e.getAttribute('id')));
 const edits=[];
 for(const [index,element] of elements.entries()){
  for(const attr of element.attributes){
   const value=attr.value;
   if((index&&attr.name==='id')||((attr.name==='href'||attr.name==='xlink:href')&&value.startsWith('#')&&ids.has(value.slice(1)))||value.includes('url(#')){
    edits.push({index,name:attr.name,namespace:attr.namespaceURI,value});
   }
  }
 }
 const result={svg:template,parts,ids,edits};cache.set(source,result);
 if(cache.size>CACHE_LIMIT)cache.delete(cache.keys().next().value);
 return result;
}
export function validateLatexInput(source){compile(source);return true;}
export function mathMetrics(source,fontSize=17){
 return metrics(compile(source).parts,fontSize);
}
function metrics(parts,fontSize){
 return {width:parts[2]*fontSize/1000,height:parts[3]*fontSize/1000,
  ascent:-parts[1]*fontSize/1000,descent:(parts[1]+parts[3])*fontSize/1000};
}
/** Returns an actual SVG subtree with embedded path glyphs and accurate bounds. */
export function renderLatexSvg(source,x,y,fontSize=17,{anchor='start',vertical='baseline',color='#000',opacity=1}={}){
 const {svg,parts,ids,edits}=compile(source),m=metrics(parts,fontSize);
 const left=x-(anchor==='middle'?m.width/2:anchor==='end'?m.width:0);
 const top=vertical==='middle'?y-m.height/2:y-m.ascent;
 const copy=svg.cloneNode(true);
 // fontCache:'local' yields standalone <defs>/<use> glyphs, but cloned
 // cached labels would otherwise duplicate IDs when displayed twice in one
 // SVG export. Namespace both definitions and their references per instance.
 const instance=`mi-math-${++nextMathInstance}-`;
 if(edits.length){
  const elements=[copy,...copy.querySelectorAll('*')];
  for(const {index,name,namespace,value} of edits){
   let next=value;
   if(index&&name==='id')next=instance+value;
   else if((name==='href'||name==='xlink:href')&&value.startsWith('#')&&ids.has(value.slice(1)))next='#'+instance+value.slice(1);
   else if(value.includes('url(#'))next=value.replace(/url\(#([^)]+)\)/g,(_whole,id)=>ids.has(id)?`url(#${instance}${id})`:_whole);
   if(next!==value)elements[index].setAttributeNS(namespace,name,next);
  }
 }
 copy.setAttribute('x',String(left));copy.setAttribute('y',String(top));
 copy.setAttribute('width',String(m.width));copy.setAttribute('height',String(m.height));
 copy.setAttribute('color',color);copy.setAttribute('opacity',String(opacity));
 copy.setAttribute('pointer-events','none');copy.removeAttribute('style');
 copy.removeAttribute('role');copy.removeAttribute('focusable');
 copy.setAttribute('aria-label',source);
 return copy;
}
export function mathCacheStats(){return {entries:cache.size,limit:CACHE_LIMIT};}

// Automatic names are deliberately narrower than arbitrary user-authored TeX.
const greekNames=Object.fromEntries(Array.from('αβγδεζηθικλμνξοπρστυφχψωϵϑϕϱςϖΓΔΘΛΞΠΣΥΦΨΩ').map((c,i)=>[c,'alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu nu xi o pi rho sigma tau upsilon phi chi psi omega varepsilon vartheta varphi varrho varsigma varpi Gamma Delta Theta Lambda Xi Pi Sigma Upsilon Phi Psi Omega'.split(' ')[i]]));
export function automaticMathLabel(name){
 const match=/^([A-Za-zα-ωΑ-Ωϵϑϕϱϖ])(?:(?:_([A-Za-z0-9]+))|([0-9]+))?$/u.exec(name);
 if(!match)return null;
 const [,base,sub,digits]=match;
 // Greek capitals without distinct TeX glyphs use their Unicode glyph directly.
 const stem=greekNames[base]?(base==='ο'?'o':'\\'+greekNames[base]):base;
 const suffix=sub??digits;
 return stem+(suffix===undefined?'':suffix.length===1?'_'+suffix:'_{'+suffix+'}');
}
export function pointLabelRenderMode(text,mode,automatic){
 return mode==='latex'&&(!automatic||automaticMathLabel(text)!==null)?'latex':'plain';
}

/** Allocate a mathematical point label independently of descriptive object names. */
export function newPointLabel(objects, explicitName){
 const named=explicitName&&automaticMathLabel(explicitName);
 if(named)return named;
 if(explicitName&&/^[A-Za-z][A-Za-z0-9_]*$/.test(explicitName))return '\\mathrm{'+explicitName.replace(/_/g,'\\_')+'}';
 const used=new Set(objects.flatMap(o=>[o.pointLabel,o.displayLabel,o.name]).filter(Boolean).map(v=>(automaticMathLabel(v)??v).replace(/_\{([A-Za-z0-9])\}/g,'_$1')));
 for(let i=0;;i++){
  const base=String.fromCharCode(65+i%26),cycle=Math.floor(i/26);
  const label=base+(cycle===0?'':cycle<10?'_'+cycle:'_{'+cycle+'}');
  if(!used.has(label))return label;
 }
}

/** Mathematical labels for non-point geometry; unrelated plots/text retain their defaults. */
const geometryLabelStems=Object.fromEntries(Object.entries({
 '\\ell':'line ray perpBisector angleBisector parallelThrough perpendicularThrough normalPlane plotTangent plotNormal planeIntersection tangentCircle',
 s:'segment fixedLength plotSectionSegment',v:'arrow',c:'circle circleThrough3 planeSphereCircle sphereSphereCircle plotSectionCircle',
 e:'ellipse',p:'parabola',h:'hyperbola',k:'circularArc polyline bezier spline closedSpline locus freehand',
 P:'polygon triangle rectangle parallelogram regularPolygon crossSection',
 '\\Pi':'plane parallelPlane perpendicularPlane tangentPlane plotTangentPlane bisectorPlane',S:'sphere circumsphere',
 T:'tetrahedron cuboid prism pyramid cylinder cone polytope regularSolid',
 d:'distanceMeasurement','\\theta':'angle angleMeasurement fixedAngle dihedralAngleMeasurement linePlaneAngleMeasurement',
 A:'surfaceAreaMeasurement areaMeasurement',L:'perimeterMeasurement arcLengthMeasurement',m:'slopeMeasurement',V:'volumeMeasurement'
}).flatMap(([stem,types])=>types.split(' ').map(type=>[type,stem])));
// Affine copies preserve their mathematical category, including nested copies.
// Inversion may change the category or introduce a puncture; use a neutral
// curve label rather than promising a line or circle for every configuration.
function geometryLabelType(objects,object){
 const seen=new Set();
 while(object?.type==='transformCopy'){
  if(object.transform==='invert')return 'freehand';
  if(seen.has(object.id))return 'freehand';
  seen.add(object.id);
  object=objects.find(item=>item.id===object.refs?.[0]);
 }
 return geometryLabelStems[object?.type]?object.type:'freehand';
}
export function newGeometryLabel(objects,type,explicitName,object){
 const stem=geometryLabelStems[type==='transformCopy'&&object?geometryLabelType(objects,object):type];if(!stem)return undefined;
 if(explicitName&&/^[A-Za-z][A-Za-z0-9_]*$/.test(explicitName))return automaticMathLabel(explicitName)??'\\mathrm{'+explicitName.replace(/_/g,'\\_')+'}';
 const normalize=v=>(automaticMathLabel(v)??v).replace(/_\{([A-Za-z0-9])\}/g,'_$1');
 const used=new Set(objects.flatMap(o=>[o.pointLabel,o.displayLabel,o.name]).filter(Boolean).map(normalize));
 for(let i=1;;i++){const label=stem+(i<10?'_'+i:'_{'+i+'}');if(!used.has(label))return label;}
}
