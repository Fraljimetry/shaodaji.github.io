import {test} from 'node:test';
import assert from 'node:assert/strict';
import {resolveGeometry3D,spatialLineEndpoints} from '../src/geometry3d_model.mjs';
const bounds={xMin:-4,xMax:4,yMin:-4,yMax:4,zMin:-4,zMax:4};
for(const [type,expected] of [['segment',[[0,0,0],[2,0,0]]],['arrow',[[0,0,0],[2,0,0]]],['line',[[-4,0,0],[4,0,0]]],['ray',[[0,0,0],[4,0,0]]]])test(type,()=>{
 const objects=[{id:'a',type:'point',xyz:[0,0,0]},{id:'b',type:'point',xyz:[2,0,0]},{id:'c',type,refs:['a','b']}];
 assert.deepEqual(spatialLineEndpoints(resolveGeometry3D(objects).get('c'),bounds),expected);
 objects[1].xyz=[0,0,0];assert.equal(spatialLineEndpoints(resolveGeometry3D(objects).get('c'),bounds),null);
});
test('ray outside and pointing away',()=>{assert.equal(spatialLineEndpoints({a:[5,0,0],d:[1,0,0],domain:'ray'},bounds),null);});
