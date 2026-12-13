// A return cubic with matching endpoint derivative vectors (C1 for equal parameter spans).
export function bezierClosure(points){
 const [a,b,c,d]=points;
 return [d,d.map((v,i)=>v+(v-c[i])),a.map((v,i)=>v+(v-b[i])),a];
}
export function bezierSegments(points,closed=false){
 return closed?[points,bezierClosure(points)]:[points];
}
export function sampleBezier(points,count,closed=false){
 return bezierSegments(points,closed).flatMap((p,k)=>Array.from({length:count+1},(_,i)=>{
 const t=i/count,u=1-t;
 return p[0].map((v,j)=>u*u*u*v+3*u*u*t*p[1][j]+3*u*t*t*p[2][j]+t*t*t*p[3][j]);
 }).slice(k?1:0));
}
