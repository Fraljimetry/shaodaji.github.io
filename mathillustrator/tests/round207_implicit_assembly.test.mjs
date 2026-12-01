// Round 384: winding-only golden migration; prior hashes verified against pre-winding sampler, exact coordinates, face order and counters preserved.
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {newScene3D,add3DPlot,sample3DPlot,sample3DPlotSteps} from '../src/plot3d.mjs';
// Complete output hashes from the unchanged Round 206 sampler. Cover zero
// lattice values, rejected discontinuities, strict region clipping, an exact
// clipping-box boundary and the highly folded periodic implicit surface.
const fixtures=[
 ['x*y*z=0',40,null,null,'b5a76532a88bef47404cd40302f4a14b282e2e00ae40aeb5830f4c3b87d569f5'],
 ['1/x=0',40,null,null,'2f076f91274b0c5d4148e1c5b79fbfdb3ee071e6ec5d8effb1ca6a92506729c5'],
 ['x^2+y^2+z^2=4',30,'x>0',null,'84733ec67d619c02fa1bfbdce88111049cafaf5355b847619e16b853462e08b1'],
 ['x^2+y^2+z^2=4',40,null,{xMin:-2,xMax:2,yMin:-2,yMax:2,zMin:-2,zMax:2},'f1ddbdac3621c00130cde5537b1dd80e8c6ae0eb21b4430c112407d89c6c8660'],
 ['cos(x)*cos(phi*y)+cos(y)*cos(phi*z)+cos(z)*cos(phi*x)',22,null,{xMin:-5.1,xMax:5.1,yMin:-5.1,yMax:5.1,zMin:-5.1,zMax:5.1},'0a9adff0101c7f7be7f3bad2fc640e08010998ce33ef1cb4f0126a498f897131'],
];
for(const [expr,detail,condition,bounds,expected] of fixtures){
 test(`R207 implicit output fidelity: ${expr} detail ${detail} condition ${condition||'none'}`,()=>{
  const plot=add3DPlot(newScene3D(),'implicit3d',[expr],bounds ?? undefined);
  if(condition)plot.regionCondition=condition;
  const result=sample3DPlot(plot,detail);
  assert.equal(result.limited,false);
  assert.equal(createHash('sha256').update(JSON.stringify(result)).digest('hex'),expected);
 });
}
test('R207 interrupted high-detail construction publishes no partial mesh',()=>{
 const plot=add3DPlot(newScene3D(),'implicit3d',['x^2+y^2-z^2=1']);
 const generator=sample3DPlotSteps(plot,120);
 for(let i=0;i<200;i++)assert.equal(generator.next().done,false);
 assert.equal(generator.return().done,true);
 // A completed low-detail solve still works after cancellation.
 const mesh=sample3DPlot(plot,24);
 assert.ok(mesh.faces.length>1000);
 assert.equal(mesh.limited,false);
});
