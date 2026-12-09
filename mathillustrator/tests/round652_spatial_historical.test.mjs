import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialLineIntersection as ll,spatialLinePlaneIntersection as lp,spatialLineSphereIntersections as ls,spatialPlaneSphereIntersection as ps,spatialCircleIntersections as cc,spatialCurvedIntersectionPoint as branch} from '../src/geometry3d_relations.mjs';
const line=(a,d,domain='infinite',length=1)=>({a,d,domain,length});
const plane=(origin,normal=[0,0,1])=>({origin,normal});
const sphere={center:[0,0,0],radius:1};
test('R84: strict finite endpoint boundaries across relation families',()=>{
 const segment=line([0,0,0],[1,0,0],'segment');
 assert.equal(ll(segment,line([1+5e-13,0,0],[0,1,0])),null);
 assert.equal(lp(segment,plane([1+5e-13,0,0],[1,0,0])),null);
 assert.equal(ls({...segment,length:1-5e-13},sphere).length,0);
 assert.equal(branch({...segment,length:1-5e-13},sphere,'sphere',1),null);
 assert.deepEqual(ll(segment,line([1,0,0],[0,1,0])),{xyz:[1,0,0]});
 assert.deepEqual(lp(segment,plane([1,0,0],[1,0,0])),{xyz:[1,0,0]});
 assert.deepEqual(ls(segment,sphere),[{xyz:[1,0,0]}]);
});
test('R75: tiny skew lines do not invent incidence',()=>{
 assert.equal(ll(line([0,0,0],[1,0,0]),line([0,0,1e-12],[0,1,0])),null);
 assert.deepEqual(ll(line([0,0,0],[1,0,0]),line([1e-12,0,0],[0,1,0])),{xyz:[1e-12,0,0]});
});
test('R77: shallow secants remain two roots and near misses stay empty',()=>{
 for(const scale of [1e-6,1,1e6]){
  const s={center:[0,0,0],radius:scale};
  assert.equal(ls(line([0,scale*(1-1e-12),0],[1,0,0]),s).length,2);
  assert.equal(ls(line([0,scale*(1+1e-12),0],[1,0,0]),s).length,0);
  assert.equal(ls(line([0,scale,0],[1,0,0]),s).length,1);
  assert.equal(ps(plane([0,0,scale*(1-1e-12)]),s).kind,'circle');
  assert.equal(ps(plane([0,0,scale*(1+1e-12)]),s).kind,'empty');
 }
});
test('R77: distinct nearly concentric circles still cross twice',()=>{
 const a={...sphere,normal:[0,0,1]}, b={...a,center:[1e-12,0,0]};
 const roots=cc(a,b);assert.equal(roots.length,2);for(const {xyz} of roots)assert.ok(Math.abs(xyz[0]-5e-13)<1e-15);
 assert.equal(cc(a,a).length,0);
});
