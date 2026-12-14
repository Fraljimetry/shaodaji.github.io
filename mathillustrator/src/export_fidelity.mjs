/** Publication preflight for basic pdfLaTeX/TikZ export.
 * The current exporter prints world coordinates to five decimal places in cm.
 * Do not silently flatten geometry after quantization or exceed TeX's bounded
 * dimensions. This check is deliberately conservative; JSON/SVG stay available.
 */
import {createResolver,focalEllipse,shapeVerticesFromPoints} from './model.mjs?cut=round48182592770965313038240614751';
import {regularPolygonVertices} from './geometry.mjs?cut=round48182592770965313038240614751';

export const TIKZ_DECIMALS = 5;
export const TIKZ_COORD_LIMIT = 300; // cm; allow 100cm extension for infinite lines
export function tikzPoint(p){return `(${p[0].toFixed(TIKZ_DECIMALS)},${p[1].toFixed(TIKZ_DECIMALS)})`;}
export function tikzGeometryIssue(doc){
 const resolver=createResolver(doc);
 const normal=p=>Array.isArray(p)&&p.length===2&&p.every(x=>Number.isFinite(x)&&Math.abs(x)<=TIKZ_COORD_LIMIT);
 const quant=n=>Number(n.toFixed(TIKZ_DECIMALS)); // -0 and +0 render as the same TeX dimension
 const same=(a,b)=>quant(a[0])===quant(b[0])&&quant(a[1])===quant(b[1]);
 for(const o of doc.objects){
  if(o.hidden||o.style?.opacity===0)continue;
  let ps=[];
  if(o.type==='point'||o.type==='midpoint')ps=[resolver.at(o.id)];
  else if(o.type==='node'||o.type==='text')ps=[o.xy];
  else if(o.type==='freehand')ps=o.path;
  else if(o.refs)ps=resolver.points(o);
  if(ps.some(p=>!normal(p)))return 'A visible object has coordinates beyond the reliable ±300 cm TikZ export range.';
  if(o.type==='circle'&&Object.hasOwn(o,'radius')){const c=resolver.circle(o);if(!c||c.radius>100||quant(c.radius)<=0)return 'Circle radius exceeds TikZ export limits or is degenerate.';}
  if(o.type==='ellipse'&&ps.length===3){
   const e=focalEllipse(ps);
   if(!e||!normal([e.cx,e.cy])||e.rx>100||e.ry>100)return 'Focal ellipse exceeds TikZ export limits or is degenerate.';
   if(quant(e.rx)<=0||quant(e.ry)<=0)return 'A focal ellipse radius would collapse after TikZ rounding.';
  }
  if(['segment','arrow','line','morphism','circle','rectangle','ellipse'].includes(o.type)&&ps.length===2){
   const [a,b]=ps;
   if(a&&b&&(a[0]!==b[0]||a[1]!==b[1])&&same(a,b))return 'A visible construction would collapse after TikZ coordinate rounding.';
   if(a&&b&&['rectangle','ellipse'].includes(o.type)){
    // A rectangle may be long in one direction but lose its thin side.
    // A nonflat ellipse may similarly turn into an invalid zero-radius ellipse.
    for(let axis=0;axis<2;axis++)if(a[axis]!==b[axis]&&quant(a[axis])===quant(b[axis]))
     return 'A thin rectangle or ellipse axis would collapse after TikZ rounding.';
   }
  }
  if(['polygon','polyline','bezier','angle','freehand'].includes(o.type)){
   for(let i=1;i<ps.length;i++)if(ps[i-1]&&ps[i]&&!((ps[i-1][0]===ps[i][0])&&(ps[i-1][1]===ps[i][1]))&&same(ps[i-1],ps[i]))
    return 'An edge or curve control point would collapse after TikZ rounding.';
  }
  if(o.type==='polygon'&&ps.length>2&&ps.at(-1)&&ps[0]&&same(ps.at(-1),ps[0])&&(ps.at(-1)[0]!==ps[0][0]||ps.at(-1)[1]!==ps[0][1]))
   return 'A polygon closing edge would collapse after TikZ rounding.';
  if(['rectangle','parallelogram'].includes(o.type)&&ps.every(Boolean)){
   const vertices=shapeVerticesFromPoints(o.type,ps);
   if(vertices.length!==4||vertices.some(v=>!normal(v))||vertices.some((v,i)=>same(v,vertices[(i+1)%4])))
    return 'The rectangle or parallelogram exceeds TikZ bounds or an edge collapses after rounding.';
  }
  if(o.type==='regularPolygon'&&ps.length===2&&ps.every(Boolean)){
   const verts=regularPolygonVertices(ps[0],ps[1],o.sides);
   if(verts.some(v=>!normal(v))||verts.some((v,i)=>same(v,verts[(i+1)%verts.length])))
    return 'The regular polygon exceeds TikZ bounds or collapses after coordinate rounding.';
  }
 }
 return null;
}

/** Capture only the state consumed by an asynchronous image export. SVG drawing
 * is synchronous; the serialized image and its settings must travel together. */
export function imageExportState(document,view,size,revision,generation,abortToken){
 const s=document.settings;
 const camera=document.scene3d?.options;
 return Object.freeze({signature:JSON.stringify([revision,generation,view.cx,view.cy,view.scale,size.w,size.h,abortToken,
  camera?.yaw,camera?.pitch,camera?.zoom,camera?.projection,camera?.fixRegion,camera?.fixedBounds,
  s.plot3dEnabled,s.background,s.exportScale,s.exportWidth,s.exportTransparent,s.exportRegion,s.exportPadding,s.page,s.exportGuides]),
  background:s.background,factor:s.exportScale,width:s.exportWidth??0,transparent:!!s.exportTransparent});
}
/** Rendering an export must not overwrite the editor's last budget status. */
export function isolatedRenderStatus(getStatus,setStatus,render){
 const previous=getStatus();setStatus(false);
 try{const value=render();return {value,limited:getStatus()};}
 finally{setStatus(previous);}
}
/** Identical projected arrow geometry for SVG and dense canvas painting. */
export function projectedArrow(field){
 // Projected points also carry depth; SVG polygon vertices must be 2D.
 const a=field.start.slice(0,2),b=field.end.slice(0,2),requested=field.width??1.5,dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
 if(field.curve){
  if(!Number.isFinite(len)||len<=1e-9||!Number.isFinite(requested)||requested<=0)return null;
  const ox=dy/len*requested/2,oy=-dx/len*requested/2;
  return {outline:[[a[0]+ox,a[1]+oy],[b[0]+ox,b[1]+oy],[b[0]-ox,b[1]-oy],[a[0]-ox,a[1]-oy]]};
 }
 if(!Number.isFinite(len)||len<.5||!Number.isFinite(requested)||requested<=0)return null;
 const head=Math.min(len*.7,Math.max(requested*1.5,6*Math.max(.7,Math.min(2,Math.sqrt(requested/1.5))))),ux=dx/len,uy=dy/len;
 const half=Math.min(head*.67,Math.max(head*.4,requested*.65)),width=Math.min(requested,half*1.6);
 const base=[b[0]-head*ux,b[1]-head*uy],left=[base[0]+half*uy,base[1]-half*ux],right=[base[0]-half*uy,base[1]+half*ux];
 const shaftEnd=[base[0]+head*.1*ux,base[1]+head*.1*uy];
 // Single silhouette for Canvas, so translucent shaft/head overlap cannot darken.
 const offset=[uy*width/2,-ux*width/2],shift=(p,k)=>[p[0]+k*offset[0],p[1]+k*offset[1]];
 return {a,b,width,left,right,shaftEnd,outline:[shift(a,1),shift(base,1),left,b,right,shift(base,-1),shift(a,-1)]};
}

/** Export resolved world-space points, never screen coordinates. Quote names
 * and neutralize spreadsheet formula prefixes in user-controlled text. */
export function pointCoordinatesCsv(points,dimension){
 const quote=value=>{let text=String(value??'');if(/^[\s]*[=+@-]|^[\t\r\n]/.test(text))text="'"+text;return '"'+text.replaceAll('"','""')+'"';};
 const rows=[dimension===3?'Name,x,y,z':'Name,x,y'];
 for(const {name,coordinates} of points){
  if(!Array.isArray(coordinates)||coordinates.length!==dimension||!coordinates.every(Number.isFinite))continue;
  rows.push([quote(name),...coordinates].join(','));
 }
 return rows.join('\r\n')+'\r\n';
}

/** Exact raster width (0 = existing scale); preserve source aspect ratio. */
export function rasterExportDimensions(w,h,factor,requested=0){
 if(!Number.isFinite(w)||!Number.isFinite(h)||w<=0||h<=0||!Number.isInteger(requested)||requested<0||requested>16384)throw Error('Invalid raster dimensions.');
 const width=requested||Math.max(1,Math.round(w*factor)),height=Math.max(1,Math.round(h*(requested?requested/w:factor)));
 if(!Number.isFinite(width)||!Number.isFinite(height)||width>16384||height>16384||width*height>36e6)throw Error('Raster output exceeds the 36-megapixel / 16384-pixel limit. Lower export resolution or resize the viewport.');
 return {width,height};
}

/** Bounds of painted pixels in a transparent viewport probe. Padding is in
 * viewport coordinates; never enlarge the original visible viewport. */
export function paintedCropBounds(data,width,height,w,h,padding=12){
 let left=width,top=height,right=-1,bottom=-1;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++)if(data[(y*width+x)*4+3]){
  left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
 }
 if(right<0)return null;
 const x=Math.max(0,left*w/width-padding),y=Math.max(0,top*h/height-padding);
 return {x,y,width:Math.min(w,(right+1)*w/width+padding)-x,height:Math.min(h,(bottom+1)*h/height+padding)-y};
}
