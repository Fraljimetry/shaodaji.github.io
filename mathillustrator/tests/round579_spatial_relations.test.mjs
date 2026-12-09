import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spatialProjection,spatialRelatedLine,spatialLineIntersection,spatialLinePlaneIntersection,spatialPlaneIntersection} from '../src/geometry3d_relations.mjs';
const line=(a,d,domain='infinite',length=1)=>({a,d,domain,length});
const plane=(origin,normal)=>({origin,normal});
const x=line([0,0,0],[1,0,0]),y=line([0,0,0],[0,1,0]);
const xy=plane([0,0,0],[0,0,1]);
const close=(a,b)=>assert.ok(Math.hypot(...a.map((v,i)=>v-b[i]))<1e-9,`${a} != ${b}`);
test('orthogonal projections use supporting lines and arbitrary planes',()=>{
 close(spatialProjection([2,3,4],x,'line').xyz,[2,0,0]);
 close(spatialProjection([2,3,4],xy,'plane').xyz,[2,3,0]);
 const n=[Math.SQRT1_2,Math.SQRT1_2,0];close(spatialProjection([2,2,4],plane([1,1,0],n),'plane').xyz,[1,1,4]);
 assert.equal(spatialProjection([NaN,0,0],x,'line'),null);
});
test('related lines reject nonunique perpendicular and use plane normal',()=>{
 close(spatialRelatedLine([2,3,0],x,'parallelLine').d,[1,0,0]);
 close(spatialRelatedLine([2,3,0],x,'perpendicularLine').d,[0,-1,0]);
 assert.equal(spatialRelatedLine([2,0,0],x,'perpendicularLine'),null);
 close(spatialRelatedLine([2,3,0],xy,'normalPlane').d,[0,0,1]);
});
test('line intersections distinguish skew, parallel, coincident and finite domains',()=>{
 close(spatialLineIntersection(x,y).xyz,[0,0,0]);
 close(spatialLineIntersection(x,line([2,3,0],[0,1,0])).xyz,[2,0,0]);
 assert.equal(spatialLineIntersection(x,line([0,0,1],[0,1,0])),null);
 assert.equal(spatialLineIntersection(x,x),null);
 assert.equal(spatialLineIntersection(x,line([0,1,0],[1,0,0])),null);
 assert.equal(spatialLineIntersection(line([0,0,0],[1,0,0],'segment'),line([2,0,0],[0,1,0])),null);
 assert.equal(spatialLineIntersection(x,line([2,1,0],[0,1,0],'ray')),null);
});
test('line-plane unique intersection and domain restrictions',()=>{
 close(spatialLinePlaneIntersection(line([1,2,3],[0,0,-1]),xy).xyz,[1,2,0]);
 assert.equal(spatialLinePlaneIntersection(x,xy),null);
 assert.equal(spatialLinePlaneIntersection(line([0,0,1],[0,0,1],'ray'),xy),null);
});
test('plane-plane intersection satisfies both equations',()=>{
 const a=plane([0,0,3],[0,0,1]),b=plane([2,0,0],[1,0,0]);
 const l=spatialPlaneIntersection(a,b);close(l.a,[2,0,3]);close(l.d,[0,1,0]);
 assert.equal(spatialPlaneIntersection(xy,xy),null);
 assert.equal(spatialPlaneIntersection(xy,a),null);
});
