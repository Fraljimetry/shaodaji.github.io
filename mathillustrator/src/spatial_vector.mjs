// Shared arithmetic only; domain checks and numerical tolerances stay with each construction kernel.
export const sub=(a,b)=>a.map((v,i)=>v-b[i]);
export const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
export const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
export const add=(a,b)=>a.map((v,i)=>v+b[i]);
export const norm=a=>Math.hypot(...a);
