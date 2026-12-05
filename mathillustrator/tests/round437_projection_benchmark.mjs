import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const versions=await Promise.all(process.argv.slice(2).map(p=>import(pathToFileURL(p+'/src/plot3d.mjs').href)));
const hash=r=>createHash('sha256').update(JSON.stringify([r.faces,r.lines,r.primitives,r.cube,r.gridLines,r.axesLines,r.limited])).digest('hex');
for(const kind of ['implicit3d','surface3d','vector3d']){
 const scenes=versions.map(v=>{const s=v.newScene3D();v.add3DPlot(s,kind,kind==='implicit3d'?['cos(x)*cos(phi*y)+cos(y)*cos(phi*z)+cos(z)*cos(phi*x)=1']:kind==='surface3d'?['sin(x)*cos(y)']:['x','y','z']);s.options.detail=32;s.options.grid=true;s.options.axes=true;return s;});
 for(const projection of ['perspective','orthographic']){
  const times=[[],[]];let faces;
  for(let j=0;j<5;j++){
   const hashes=[];
   for(const i of [j%2,1-j%2]){
    const s=scenes[i];s.options.projection=projection;s.options.yaw=j%2?32:-38;s.options.pitch=j%2?60:26;
    const t=performance.now(),r=versions[i].project3DScene(s,1000,700);const elapsed=performance.now()-t;
    if(j>=2)times[i].push(elapsed);hashes[i]=hash(r);faces=r.faces.length;assert.equal(r.limited,false);
   }
   assert.equal(hashes[0],hashes[1]);
  }
  console.log(kind,projection,faces, times.map(a=>a.sort((x,y)=>x-y)[1].toFixed(2)).join(' -> '),'ms; 5/5 exact');
 }
}
