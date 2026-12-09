import test from 'node:test';
import assert from 'node:assert/strict';
import {completionCandidates,argumentContext} from '../src/input_assist.mjs';
const spatial={dimension:'3d',kind:'algebra'};
test('spatial help advertises live coordinate expressions',()=>{
 assert(completionCandidates('',spatial).some(x=>x.insert.includes('Slider(')));
 assert(completionCandidates('',spatial).some(x=>x.insert.includes('cos(t), sin(t), t')));
 assert(!completionCandidates('',{dimension:'2d'}).some(x=>x.insert.includes('sin(t), t')));
});
test('spatial parameter hints reflect named arguments and angle arity',()=>{
 assert.equal(argumentContext('Rotate(A,L,',11,spatial).args[2],'amount=angle (rad)');
 assert.equal(argumentContext('Dilate(A,O,',11,spatial).args[2],'amount=factor');
 assert.equal(argumentContext('Angle(A,B,',10,spatial).index,2);
 assert.equal(argumentContext('Rotate(A,B,',11,{dimension:'2d'}).args[2],'angle (radians)');
});
