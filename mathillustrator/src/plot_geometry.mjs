/** Exact, deliberately limited polynomial recognition. Never infer geometry from sampled pixels.
 * Unsupported syntax returns null; plotted paths remain ordinary curves. */
const z=()=>[0,0,0,0,0,0]; // 1,x,y,x²,xy,y²
function add(a,b,s=1){return a.map((v,i)=>v+s*b[i]);}
function mult(a,b){
 const out=z(),powers=[[0,0],[1,0],[0,1],[2,0],[1,1],[0,2]];
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
  const u=powers[i][0]+powers[j][0],v=powers[i][1]+powers[j][1];
  const k=powers.findIndex(p=>p[0]===u&&p[1]===v);
  if(k<0){if(a[i]!==0&&b[j]!==0)return null;}else out[k]+=a[i]*b[j];
 }return out;
}
export function polynomial2(source){
 if(typeof source!=='string'||source.length>240)return null;
 const compact=source.replace(/\s+/g,'').toLowerCase().replace(/[−×÷π]/g,c=>({'−':'-','×':'*','÷':'/','π':'pi'})[c]);
 // Use the plotting parser's multiplication and constant conventions. Never
 // approximate a sampled curve to manufacture an exact geometric object.
 const raw=compact.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|phi|φ|ϕ|pi|e|[xy()+*/^\-]/g)||[];
 if(raw.join('')!==compact)return null;
 const ts=[];
 for(const token of raw){
  const previous=ts.at(-1);
  const priorValue=previous&&(/^(?:\d|\.|pi$|phi$|φ$|ϕ$|e$|x$|y$|\)$)/.test(previous));
  const nextValue=/^(?:\d|\.|pi$|phi$|φ$|ϕ$|e$|x$|y$|\()/.test(token);
  if(priorValue&&nextValue)ts.push('*');
  ts.push(token);
 }
 let k=0;
 const peek=()=>ts[k],take=()=>ts[k++];
 function primary(){const t=take();if(!t)return null;
  if(t==='('){const a=expr();if(take()!==')')return null;return a;}
  if(t==='x'||t==='y'){const a=z();a[t==='x'?1:2]=1;return a;}
  if(['pi','e','phi','φ','ϕ'].includes(t)){const a=z();a[0]=t==='pi'?Math.PI:t==='e'?Math.E:(1+Math.sqrt(5))/2;return a;}
  const n=Number(t);if(!Number.isFinite(n))return null;const a=z();a[0]=n;return a;
 }
 function power(){let a=primary();if(!a)return null;if(peek()==='^'){take();const exp=Number(take());if(![0,1,2].includes(exp))return null;if(exp===0){a=z();a[0]=1;}else if(exp===2)a=mult(a,a);}return a;}
 function unary(){if(peek()==='+'||peek()==='-'){const op=take(),a=unary();return a&&(op==='-'?a.map(v=>-v):a);}return power();}
 function product(){let a=unary();if(!a)return null;while(peek()==='*'||peek()==='/'){const op=take(),b=unary();if(!b)return null;
  if(op==='*'){a=mult(a,b);}else{if(b.slice(1).some(v=>v!==0)||b[0]===0)return null;a=a.map(v=>v/b[0]);}if(!a)return null;
 }return a;}
 function expr(){let a=product();if(!a)return null;while(peek()==='+'||peek()==='-'){const op=take(),b=product();if(!b)return null;a=add(a,b,op==='+'?1:-1);}return a;}
 const result=expr();return result&&k===ts.length&&result.every(Number.isFinite)?result:null;
}
function zero(v){return v===0;}
function clean(source){return String(source||'').replace(/\s+/g,'').toLowerCase();}
function circleFromCoefficients(p){const [c,x,y,xx,xy,yy]=p,scale=Math.max(...p.map(Math.abs),1);
 if(!zero(xy,scale)||zero(xx,scale)||!zero(xx-yy,scale))return null;
 const cx=-x/(2*xx),cy=-y/(2*xx),r2=cx*cx+cy*cy-c/xx,r=Math.sqrt(r2);
 return Number.isFinite(r)&&r>0&&[cx,cy].every(Number.isFinite)?{kind:'circle',center:[cx,cy],radius:r}:null;
}
function lineFromCoefficients(p){const [c,x,y,xx,xy,yy]=p,scale=Math.max(...p.map(Math.abs),1);
 if(![xx,xy,yy].every(v=>zero(v,scale)))return null;
 const magnitude=Math.max(Math.abs(x),Math.abs(y));if(!(magnitude>0)||!p.every(Number.isFinite))return null;
 const sx=x/magnitude,sy=y/magnitude,norm=Math.hypot(sx,sy),square=norm*norm;
 const scaledC=-c/magnitude;
 const coordinate=component=>Number.isFinite(scaledC)?scaledC*(component/square):(-c*(component/square))/magnitude;
 const a=[coordinate(sx),coordinate(sy)],d=[-sy/norm,sx/norm];
 return a.every(Number.isFinite)?{kind:'line',a,d,domain:'infinite',length:1}:null;
}
function fullTurn(o){return Math.abs((o.tMax-o.tMin)-2*Math.PI)<=32*Number.EPSILON*Math.max(1,Math.abs(o.tMin),Math.abs(o.tMax),2*Math.PI);}
/** The returned shape is valid only for the specifically recognized syntax, not an approximation. */
export function recognizedPlotGeometry(o){
 if(!o||!['function','implicit','parametric'].includes(o.type))return null;
 if(o.type==='function'){
  const p=polynomial2(o.expr);return p&&zero(p[3])&&zero(p[4])&&zero(p[5])&&zero(p[2])
   ?{kind:'line',a:[0,p[0]],d:[1,p[1]],domain:'infinite',length:1}:null;
 }
 if(o.type==='implicit'){
  const parts=String(o.expr).split('=');if(parts.length>2)return null;
  // Recognize translated sums of squares before expanding them, avoiding
  // loss of the small radius in the constant coefficient.
  if(parts.length===2){
   const match=clean(parts[0]).match(/^\(([^()]+)\)\^2\+\(([^()]+)\)\^2$/);
   if(match){const a=polynomial2(match[1]),b=polynomial2(match[2]),r=polynomial2(parts[1]);
    if(a&&b&&r&&r.slice(1).every(zero)&&r[0]>0&&a.slice(3).every(zero)&&b.slice(3).every(zero)){
     const pair=a[1]!==0&&a[2]===0&&b[1]===0&&b[2]!==0?[a,b]:b[1]!==0&&b[2]===0&&a[1]===0&&a[2]!==0?[b,a]:null;
     if(pair&&Math.abs(pair[0][1])===Math.abs(pair[1][2])){const center=[-pair[0][0]/pair[0][1],-pair[1][0]/pair[1][2]],radius=Math.sqrt(r[0])/Math.abs(pair[0][1]);if(center.every(Number.isFinite)&&Number.isFinite(radius)&&radius>0)return {kind:'circle',center,radius};}
    }
   }
  }
  const a=polynomial2(parts[0]),b=parts.length===2?polynomial2(parts[1]):[0,0,0,0,0,0];
  if(!a||!b)return null;const p=add(a,b,-1);
  return circleFromCoefficients(p)||lineFromCoefficients(p);
 }
 // Recognition describes the carrier; endpoint membership is checked separately.
 if(o.polar){
  const p=polynomial2(clean(o.rExpr).replace(/\bt\b/g,'x'));
  if(!p||p.slice(1).some(v=>!zero(v))||!fullTurn(o))return null;
  const r=Math.abs(p[0]);return r>0?{kind:'circle',center:[0,0],radius:r}:null;
 }
 const t=o.parameter||'t',x=clean(o.xExpr),y=clean(o.yExpr);
 // x/y in a parametric expression are not independent parameters. They may
 // be slider names, so treating x as the polynomial's parameter is unsound.
 const variables=o.parameter?[o.parameter]:['u','v'];
 const toPolynomial=source=>{
  try{
   const tokens=curveExpressionTokens(source,variables);
   if(tokens.some(token=>token.kind==='word'&&!variables.includes(token.value)&&!['pi','e','phi'].includes(token.value)))return null;
   let normalized=source;
   for(const token of tokens.slice().reverse())if(token.kind==='word'&&variables.includes(token.value))
    normalized=normalized.slice(0,token.start)+'x'+normalized.slice(token.end);
   return polynomial2(normalized);
  }catch{return null;}
 };
 // Full circles with simple translated/scaled sine/cosine components.
 const component=(source)=>{
  const match=source.match(/^([+-]?(?:(?:\d+(?:\.\d*)?|\.\d+)\*?)?)(sin|cos)\((t|u|v)\)([+-](?:\d+(?:\.\d*)?|\.\d+))?$/);
  if(!match||match[3]!==t)return null;
  const raw=match[1],factor=!raw||raw==='+'?1:raw==='-'?-1:Number(raw.replace(/\*$/,''));
  const offset=Number(match[4]||0);
  return Number.isFinite(factor)&&Number.isFinite(offset)?{factor,kind:match[2],offset}:null;
 };
 const xc=component(x),yc=component(y);
 if(o.parameter&&fullTurn(o)&&xc&&yc&&xc.kind!==yc.kind&&Math.abs(xc.factor)===Math.abs(yc.factor)&&xc.factor!==0)
  return {kind:'circle',center:[xc.offset,yc.offset],radius:Math.abs(xc.factor)};
 // Linear parameter components yield finite line segments (not infinite lines).
 const px=toPolynomial(o.xExpr),py=toPolynomial(o.yExpr);
 if(!px||!py||[px,py].some(p=>[p[2],p[3],p[4],p[5]].some(v=>!zero(v))))return null;
 const dx=px[1],dy=py[1],norm=Math.hypot(dx,dy);if(norm===0)return null;
 return {kind:'line',a:[px[0]+dx*o.tMin,py[0]+dy*o.tMin],d:[dx/norm,dy/norm],domain:'segment',length:norm*(o.tMax-o.tMin)};
}

// RF03: mathematical differential at an intrinsic parameter (or an implicit
// curve point). Rendering samples are deliberately not accepted as input.
import {parseCurveExpression,parseParametric,parseImplicit,curveExpressionTokens} from './plot_modes.mjs?cut=round1144';
import {planarPlotAdmits} from './region_condition.mjs?cut=round1144';
function differentialSlope(fn,t,lo=-Infinity,hi=Infinity){
 const p=fn(t),h=Math.min(1e-5*Math.max(1,Math.abs(t)),(hi-lo)/16);
 if(!p?.every(Number.isFinite)||!(h>0)||t+h===t)return null;
 const at=d=>t+d>=lo&&t+d<=hi?fn(t+d):null;
 const slope=(a,b,s)=>a?.every(Number.isFinite)&&b?.every(Number.isFinite)?a.map((v,i)=>(v-b[i])/s):null;
 const close=(a,b)=>a&&b&&Math.hypot(...a.map((v,i)=>v-b[i]))<=.002*Math.max(1e-8,Math.hypot(...a),Math.hypot(...b));
 const l=at(-h),r=at(h),l2=at(-h/2),r2=at(h/2);
 if(l&&r&&l2&&r2){const a=slope(p,l2,h/2),b=slope(r2,p,h/2),d=slope(r2,l2,h);return close(a,b)&&close(d,slope(r,l,2*h))?d:null;}
 const sign=t-h<lo?1:t+h>hi?-1:0;
 if(!sign)return null;
 const a=slope(at(sign*h/2),p,sign*h/2),b=slope(at(sign*h),p,sign*h);
 return close(a,b)?a.map((v,i)=>2*v-b[i]):null;
}
function intrinsicCurve(plot,values){
 let fn,lo=-Infinity,hi=Infinity;
 if(plot.type==='function'){
  const active={...values};delete active.x;
  const f=parseCurveExpression(plot.expr,['x',...Object.keys(active)]);
  fn=x=>[x,f({...active,x})];
 }else if(plot.type==='parametric'){
  lo=plot.tMin;hi=plot.tMax;if(!Number.isFinite(lo)||!Number.isFinite(hi)||lo>=hi)return null;
  if(plot.polar){const active={...values};delete active.t;const f=parseCurveExpression(plot.rExpr,['t',...Object.keys(active)]);fn=t=>{const r=f({...active,t});return [r*Math.cos(t),r*Math.sin(t)];};}
  else fn=parseParametric(plot.xExpr,plot.yExpr,plot.parameter,values);
 }else return null;
 return {fn,lo,hi};
}
/** Local Newton projection from a persisted world-space seed. No mesh input. */
function implicitPlotPoint(plot,seed,values){
 if(!Array.isArray(seed)||seed.length!==2||!seed.every(Number.isFinite))return null;
 const f=parseImplicit(plot.expr,values);let [x,y]=seed;
 const limit=Math.max(1,Math.hypot(x,y));
 for(let i=0;i<24;i++){
  const v=f(x,y),g=differentialSlope(t=>[f(x+t,y),f(x,y+t)],0);
  if(!Number.isFinite(v)||!g)return null;
  const n=Math.hypot(...g);if(!(n>1e-9))return null;
  const step=v/n;
  if(Math.abs(step)<=1e-10*Math.max(1,Math.abs(x),Math.abs(y)))return planarPlotAdmits(plot,[x,y])?[x,y]:null;
  if(Math.abs(step)>limit)return null;
  x-=step*g[0]/n;y-=step*g[1]/n;
  if(Math.hypot(x-seed[0],y-seed[1])>limit)return null;
 }
 return null;
}
/** Endpoint inclusion is a parameter-domain property, not a sampling tolerance.
 * Missing flags preserve the legacy closed interval. */
export function planarParameterAdmitted(plot,t,lo,hi){
 return Number.isFinite(t)&&t>=lo&&t<=hi&&
  !(plot.type==='parametric'&&((plot.startOpen===true&&t===lo)||(plot.endOpen===true&&t===hi)));
}
/** Membership of a computed carrier root. Unlike intrinsic parameter admission,
 * world-space roots require a roundoff tolerance at excluded endpoints. */
export function planarCarrierAdmits(plot,point){
 if(!planarPlotAdmits(plot,point))return false;
 if(plot?.type!=='parametric'||(!plot.startOpen&&!plot.endOpen))return true;
 const carrier=recognizedPlotGeometry(plot);if(!carrier)return true;
 try{
  const curve=intrinsicCurve(plot,{});if(!curve)return false;
  const a=curve.fn(curve.lo),b=curve.fn(curve.hi);
  const same=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])<=32*Number.EPSILON*Math.max(Number.MIN_VALUE,...p.map(Math.abs),...q.map(Math.abs),carrier.radius||carrier.length||0);
  if(carrier.kind==='circle')return !(plot.startOpen&&plot.endOpen&&same(point,a));
  return !(plot.startOpen&&same(point,a))&&!(plot.endOpen&&same(point,b));
 }catch{return false;}
}
/** Explicit endpoint decorations use mathematical evaluations, not clipped samples.
 * A legacy plot without either flag retains its original appearance. */
export function planarEndpointMarkers(plot,values={}){
 if(plot.type!=='parametric'||(plot.startOpen===undefined&&plot.endOpen===undefined))return [];
 try{
  const curve=intrinsicCurve(plot,values);if(!curve)return [];
  const out=[];
  for(const [t,open] of [[curve.lo,plot.startOpen===true],[curve.hi,plot.endOpen===true]]){
   const point=curve.fn(t);if(planarPlotAdmits(plot,point))out.push({point,open});
  }
  // A coincident included endpoint takes precedence over an excluded endpoint.
  if(out.length===2&&Math.hypot(...out[0].point.map((v,i)=>v-out[1].point[i]))<=32*Number.EPSILON*Math.max(1,...out.flatMap(m=>m.point.map(Math.abs))))return [{point:out[0].point,open:out.every(m=>m.open)}];
  return out;
 }catch{return [];}
}
/** Evaluate a mathematical point even if its derivative vanishes. */
export function planarPlotPoint(plot,parameter,values={}){
 try{if(plot.type==='implicit')return implicitPlotPoint(plot,parameter,values);const curve=intrinsicCurve(plot,values);if(!curve||!planarParameterAdmitted(plot,parameter,curve.lo,curve.hi))return null;
 const p=curve.fn(parameter);return planarPlotAdmits(plot,p)?p:null;}catch{return null;}
}
export function planarPlotDifferential(plot,parameter,values={}){
 try{
  let origin,d;
  if(plot.type==='implicit'){
   if(!Array.isArray(parameter)||parameter.length!==2||!parameter.every(Number.isFinite))return null;
   origin=parameter.slice();const [x,y]=origin,f=parseImplicit(plot.expr,values);
   const gradient=differentialSlope(t=>[f(x+t,y),f(x,y+t)],0);
   if(!gradient)return null;
   const norm=Math.hypot(...gradient);
   if(!(norm>0)||Math.abs(f(x,y))/norm>1e-7*Math.max(1,Math.abs(x),Math.abs(y)))return null;
   d=[-gradient[1],gradient[0]];
  }else{
   if(!Number.isFinite(parameter))return null;
   const curve=intrinsicCurve(plot,values);if(!curve||!planarParameterAdmitted(plot,parameter,curve.lo,curve.hi))return null;
   const {fn,lo,hi}=curve;
   origin=fn(parameter);d=differentialSlope(fn,parameter,lo,hi);
  }
  if(!d?.every(Number.isFinite)||!planarPlotAdmits(plot,origin))return null;
  const norm=Math.hypot(...d);if(!(norm>1e-9))return null;
  const tangent=d.map(v=>v/norm);return {origin,tangent,normal:[-tangent[1],tangent[0]]};
 }catch{return null;}
}

/** Bounded world-space parameter picking. Samples locate candidates only;
 * the selected point is evaluated on the mathematical parameterization. */
export function pickPlanarPlotParameter(plot,world,values={},preferred=null){
 try{
  if(!Array.isArray(world)||world.length!==2||!world.every(Number.isFinite))return null;
  if(plot.type==='implicit')return implicitPlotPoint(plot,world,values);
  if(plot.type==='function')return planarPlotPoint(plot,world[0],values)?world[0]:null;
  const curve=intrinsicCurve(plot,values);if(!curve||!Number.isFinite(curve.lo)||!Number.isFinite(curve.hi))return null;
  const {fn,lo,hi}=curve,step=(hi-lo)/128;
  let best=null,error=Infinity;
  const score=t=>{const p=fn(t);return planarPlotAdmits(plot,p)?Math.hypot(p[0]-world[0],p[1]-world[1]):Infinity;};
  const consider=t=>{if(!planarParameterAdmitted(plot,t,lo,hi))return;const d=score(t);if(!Number.isFinite(d))return;
   if(d<error||(d===error&&Number.isFinite(preferred)&&Math.abs(t-preferred)<Math.abs(best-preferred))){best=t;error=d;}};
  if(Number.isFinite(preferred))consider(preferred);
  for(let i=0;i<=128;i++)consider(i===128?hi:lo+i*step);
  if(best===null)return null;
  let span=step;for(let i=0;i<24;i++){const center=best;consider(Math.max(lo,center-span));consider(Math.min(hi,center+span));span/=2;}
  return best;
 }catch{return null;}
}
