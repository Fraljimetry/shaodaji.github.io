/** Bounded adaptive sampling of explicit real functions. No ODE, implicit curve, or pole certification.
 * Input/output are screen coordinates. A large jump, nonfinite sample or unresolved high
 * curvature creates a deliberate gap rather than a misleading line through a singularity.
 */
export function sampleExplicitPlot(fn, xAtPixel, yAtWorld, width, height, options={}){
 if(typeof fn!=='function'||typeof xAtPixel!=='function'||typeof yAtWorld!=='function'||!Number.isFinite(width)||width<=0||width>100000||!Number.isFinite(height)||height<=0)throw Error('Invalid plot viewport.');
 const quality=options.quality??'balanced';
 const modes={fast:{minStep:4,maxSamples:600,depth:4},balanced:{minStep:2,maxSamples:1200,depth:6},detailed:{minStep:1,maxSamples:2200,depth:8}};
 if(!Object.hasOwn(modes,quality))throw Error('Unsupported plot quality.');
 const chosen=modes[quality],step=Math.max(chosen.minStep,Math.ceil(width/chosen.maxSamples)),depth=options.depth??chosen.depth;
 const maxEvaluations=options.maxEvaluations??80000;
 if(!Number.isInteger(maxEvaluations)||maxEvaluations<10||maxEvaluations>1000000)throw Error('Invalid plot evaluation budget.');
 if(!Number.isInteger(depth)||depth<0||depth>9)throw Error('Invalid subdivision limit.');
 const segments=[];let current=[],evaluations=0,breaks=0,limited=false;
 const flush=()=>{if(current.length>1)segments.push(current);current=[];};
 const gap=()=>{flush();breaks++;};
 const limit=Math.min(height*8,1e6);
 const signatures=new WeakMap();let hasSignatures=false;
 const jumpLimit=height*0.65,errorLimit=Math.max(5,height*0.018);
 const get=px=>{if(evaluations>=maxEvaluations){limited=true;return null;}evaluations++;try{const y=fn(xAtPixel(px)),sy=yAtWorld(y);if(!Number.isFinite(y)||!Number.isFinite(sy)||Math.abs(sy)>=limit)return null;const p=[px,sy];if(fn.discontinuitySigns){signatures.set(p,fn.discontinuitySigns());hasSignatures=true;}return p;}catch{return null;}};
 const add=p=>{if(!p)return;if(!current.length||current.at(-1)[0]!==p[0])current.push(p);};
 const trace=(left,right,middle,level)=>{
  const [pa,a]=left,[pb,b]=right,[pm,m]=middle;
  if(!a||!b||!m){
   if(!a&&!b&&!m){gap();return;}
   if(level<depth&&pb-pa>0.0625){const l=[(pa+pm)/2,get((pa+pm)/2)],r=[(pm+pb)/2,get((pm+pb)/2)];trace(left,middle,l,level+1);gap();trace(middle,right,r,level+1);}else gap();
   return;
  }
  const sig=hasSignatures?signatures.get(a):undefined,other=hasSignatures?signatures.get(b):undefined,midSig=hasSignatures?signatures.get(m):undefined;
  if(sig?.some((v,i)=>!v||v!==other?.[i]||v!==midSig?.[i])){if(level<depth&&pb-pa>0.0625){const l=[(pa+pm)/2,get((pa+pm)/2)],r=[(pm+pb)/2,get((pm+pb)/2)];trace(left,middle,l,level+1);trace(middle,right,r,level+1);}else gap();return;}
  const jump=Math.abs(a[1]-b[1]),error=Math.abs(m[1]-(a[1]+b[1])/2);
  // A visible two-level jump can be below the ordinary curvature threshold.
  // Refine exact plateaus only; do not classify steep slopes by magnitude alone.
  const plateau=jump>=0.5&&(m[1]===a[1]||m[1]===b[1]);
  const suspect=jump>jumpLimit||error>errorLimit||plateau||error>=0.25;
  if(suspect&&level<depth&&pb-pa>0.0625){const l=[(pa+pm)/2,get((pa+pm)/2)],r=[(pm+pb)/2,get((pm+pb)/2)];trace(left,middle,l,level+1);trace(middle,right,r,level+1);return;}
  if(plateau){
   // At the refinement limit, distinguish a two-level step from a sampled ramp.
   const q1=get((pa+pm)/2),q3=get((pm+pb)/2);
   if(!q1||!q3||[q1,q3].every(q=>q[1]===a[1]||q[1]===b[1])){gap();return;}
  }
  // A jump on a slope leaves one concentrated residual after removing the
  // local background slope. Require persistence on a finer probe, so a
  // continuous corner or ordinary steep ramp is not rejected by slope alone.
  if(error>=0.25&&!plateau){
   const q1=get((pa+pm)/2),q3=get((pm+pb)/2);
   if(!q1||!q3){gap();return;}
   const points=[a,q1,m,q3,b];
   const dy=points.slice(1).map((p,i)=>p[1]-points[i][1]);
   const sorted=[...dy].sort((x,y)=>x-y),slope=(sorted[1]+sorted[2])/2;
   const residual=dy.map(v=>Math.abs(v-slope)),peak=Math.max(...residual),idx=residual.indexOf(peak);
   if(peak>=0.5&&residual.every((v,i)=>i===idx||v<=peak*0.1)){
    const l=points[idx],r=points[idx+1],mid=get((l[0]+r[0])/2);
    if(!mid){gap();return;}
    const halves=[mid[1]-l[1]-slope/2,r[1]-mid[1]-slope/2].map(Math.abs);
    if(Math.max(...halves)>=peak*0.85&&Math.min(...halves)<=peak*0.15){gap();return;}
   }
  }
  if(jump>jumpLimit||error>errorLimit){gap();return;}
  add(a);add(m);add(b);
 };
 let prev=[0,get(0)];
 // Deterministic nonuniform spacing reduces coherent sampling aliases.
 // Retain the original sample-count ceiling on large viewports.
 const stride=Math.max(Math.min(step,{fast:0.65,balanced:0.45,detailed:0.3}[quality]),width/chosen.maxSamples);
 for(let i=0;prev[0]<width&&!limited;i++){
  const x=Math.min(width,prev[0]+stride*(i%2===0?0.83:1.17));
  const next=[x,get(x)],mid=[(prev[0]+x)/2,get((prev[0]+x)/2)];
  trace(prev,next,mid,0);prev=next;
 }
 flush();return {segments,evaluations,breaks,limited};
}
export function plotPath(segments){return segments.map(points=>'M'+points.map((p,i)=>`${i?'L':''}${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' ')).join(' ');}
