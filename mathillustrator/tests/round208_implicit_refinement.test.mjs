// Round 384: winding-only golden migration; prior hashes verified against pre-winding sampler, exact coordinates, face order and counters preserved.
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {add3DPlot,newScene3D,sample3DPlot,sample3DPlotSteps} from '../src/plot3d.mjs';

// Exact Round 207 output baselines: the refinement optimization must not
// change numeric roots, face order, cancellation, or evaluation accounting.
const baseline=[
 ['x*y*z=0',40,null,null,'b5a76532a88bef47404cd40302f4a14b282e2e00ae40aeb5830f4c3b87d569f5'],
 ['1/x=0',40,null,null,'2f076f91274b0c5d4148e1c5b79fbfdb3ee071e6ec5d8effb1ca6a92506729c5'],
 ['x^2+y^2+z^2=4',30,'x>0',null,'84733ec67d619c02fa1bfbdce88111049cafaf5355b847619e16b853462e08b1'],
 ['x^2+y^2+z^2=4',40,null,{xMin:-2,xMax:2,yMin:-2,yMax:2,zMin:-2,zMax:2},'f1ddbdac3621c00130cde5537b1dd80e8c6ae0eb21b4430c112407d89c6c8660'],
 ['cos(x)*cos(phi*y)+cos(y)*cos(phi*z)+cos(z)*cos(phi*x)',22,null,{xMin:-5.1,xMax:5.1,yMin:-5.1,yMax:5.1,zMin:-5.1,zMax:5.1},'0a9adff0101c7f7be7f3bad2fc640e08010998ce33ef1cb4f0126a498f897131'],
];
function fixture(expr,bounds,condition){
 const plot=add3DPlot(newScene3D(),'implicit3d',[expr],bounds??undefined);
 if(condition)plot.regionCondition=condition;
 return plot;
}
for(const [expr,detail,condition,bounds,hash] of baseline){
 test(`R208 refinement remains byte-for-byte identical: ${expr} ${detail}`,()=>{
  const mesh=sample3DPlot(fixture(expr,bounds,condition),detail);
  assert.equal(mesh.limited,false);
  assert.equal(createHash('sha256').update(JSON.stringify(mesh)).digest('hex'),hash);
 });
}
test('R208 yielded sampler agrees with synchronous sampler after full drain',()=>{
 const plot=fixture('x^2+y^2-z^2=1');
 const sync=sample3DPlot(plot,44);
 const iter=sample3DPlotSteps(plot,44);
 let steps=0,result;
 for(;;){const next=iter.next();if(next.done){result=next.value;break;}steps++;}
 assert.ok(steps>30);
 assert.deepEqual(result,sync);
});
test('R208 interruption followed by fresh solve cannot leave partial output',()=>{
 const plot=fixture('sin(3*x)*cos(3*y)+z/2');
 const iter=sample3DPlotSteps(plot,80);
 for(let i=0;i<150;i++)assert.equal(iter.next().done,false);
 assert.equal(iter.return().done,true);
 const completed=sample3DPlot(plot,28);
 assert.equal(completed.limited,false);
 assert.ok(completed.faces.length>0);
});
