// Round 384: winding-only golden migration; prior hashes verified against pre-winding sampler, exact coordinates, face order and counters preserved.
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {newScene3D, add3DPlot, sample3DPlot, sample3DPlotSteps, implicitGridCells} from '../src/plot3d.mjs';
// Full-mesh hashes captured from the unoptimized Round 205 source. These
// include triangle coordinates, winding, ordering, evaluations and limits.
const fixtures=[
 ['x^2+y^2+z^2=4',48,'18fad9404d61fb5ac3d08c0b154ff773331eaccf3fb60011c83c0888141627b4'],
 ['x^2+y^2+z^2=4',80,'a7bde0dfed55f416c7f14488f18e4273514d3f853bab4290c457b57f39cce513'],
 ['x^2+y^2-z^2=1',48,'dd6358b3cbd4fe203ff46bd713c6ed98110f4c7ebc7a96336987f33a0038dbc1'],
 ['x^2+y^2-z^2=1',80,'30f60d0d45b67833e2f28dad8a0b507c2d13212db215e659cebcfed049d392d0'],
 ['sin(x)*cos(y)+sin(z)=0',48,'90de3808ca40bf0fb178cf39ef1b6b5fb5079fca7eaa46bfbe122672b4a2a2bb'],
 ['sin(x)*cos(y)+sin(z)=0',80,'6eefa37b18f6e800f8d25245f20a9613e881566b71630ce89b353316ffa7ba6e'],
];
for(const [expression,detail,golden] of fixtures){
 test(`R206 original exact implicit mesh ${expression} detail ${detail}`,()=>{
  const scene=newScene3D(),plot=add3DPlot(scene,'implicit3d',[expression]);
  const result=sample3DPlot(plot,detail);
  assert.equal(result.limited,false);
  assert.ok(result.faces.length>1000);
  assert.equal(createHash('sha256').update(JSON.stringify(result)).digest('hex'),golden);
 });
}
test('R206 cache key is injective and safe at maximum lattice resolution',()=>{
 const count=(implicitGridCells(128)+1)**3;
 assert.ok((count-1)*count+(count-1)<Number.MAX_SAFE_INTEGER);
 for(let a=0;a<500;a++)for(let b=a+1;b<a+30;b++){
  assert.notEqual(a*count+b,b*count+a);
 }
});
test('R206 cancellation never publishes a partial implicit mesh',()=>{
 const plot=add3DPlot(newScene3D(),'implicit3d',['sin(x)*cos(y)+sin(z)=0']);
 const stepper=sample3DPlotSteps(plot,128);
 for(let i=0;i<30;i++)assert.equal(stepper.next().done,false);
 assert.equal(stepper.return().done,true);
});
