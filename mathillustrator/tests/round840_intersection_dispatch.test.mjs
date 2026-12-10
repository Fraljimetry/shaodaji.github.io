import test from 'node:test';
import assert from 'node:assert/strict';
import {spatialToolCandidates,spatialToolAccepts,spatialRelationCandidates,validateGeometry3D} from '../src/geometry3d_model.mjs';
const objects=[{"id": "g1", "type": "point", "xyz": [0, 0, 0]}, {"id": "g2", "type": "point", "xyz": [2, 0, 0]}, {"id": "g3", "type": "point", "xyz": [0, 2, 0]}, {"id": "g4", "type": "point", "xyz": [0, 0, 2]}, {"id": "g5", "type": "point", "xyz": [-2, 0, 0]}, {"id": "g6", "type": "point", "xyz": [2, 2, 0]}, {"id": "g7", "type": "point", "xyz": [0, 0, -2]}, {"id": "g8", "type": "point", "xyz": [0, 0, 1]}, {"id": "g9", "type": "point", "xyz": [2, 0, 1]}, {"id": "g10", "type": "point", "xyz": [0, 2, 1]}, {"id": "g12", "type": "line", "refs": ["g5", "g2"]}, {"id": "g13", "type": "line", "refs": ["g7", "g4"]}, {"id": "g14", "type": "plane", "refs": ["g1", "g2", "g3"]}, {"id": "g15", "type": "plane", "refs": ["g1", "g2", "g4"]}, {"id": "g16", "type": "plane", "refs": ["g8", "g9", "g10"]}, {"id": "g17", "type": "sphere", "refs": ["g1", "g2"]}, {"id": "g18", "type": "sphere", "refs": ["g2", "g1"]}, {"id": "g19", "type": "circle", "refs": ["g2", "g3", "g5"]}, {"id": "g20", "type": "circle", "refs": ["g2", "g4", "g5"]}];
const cases=[["lineIntersection", ["g12", "g13"]], ["linePlaneIntersection", ["g13", "g14"]], ["planeIntersection", ["g14", "g15"]], ["lineSphereIntersection", ["g12", "g17"]], ["lineCircleIntersection", ["g12", "g19"]], ["planeSphereCircle", ["g14", "g17"]], ["sphereSphereCircle", ["g17", "g18"]], ["circleCircleIntersection", ["g19", "g20"]]];
for(const [type,refs] of cases)test(type+' in either selection order',()=>{
 const mode=['planeIntersection','planeSphereCircle','sphereSphereCircle'].includes(type)?'intersectionCurve':'intersectionPoints';
 const expected=spatialRelationCandidates(objects,type,refs);assert.ok(expected.length);
 for(const order of [refs,[...refs].reverse()]){
  const types=order.map(id=>objects.find(o=>o.id===id).type);
  assert.ok(spatialToolAccepts(mode,[],types[0]));assert.ok(spatialToolAccepts(mode,[types[0]],types[1]));
  const got=spatialToolCandidates(objects,mode,order);assert.equal(got.length,expected.length);assert.ok(got.every(o=>o.type===type));validateGeometry3D([...objects,...got]);
  if(types[0]!==types[1])assert.deepEqual(got,expected);
 }
});
test('reject incompatible operands and duplicate references',()=>{assert.equal(spatialToolAccepts('intersectionPoints',['plane'],'sphere'),false);assert.deepEqual(spatialToolCandidates(objects,'intersectionCurve',['g17','g17']),[]);});
