import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {translated} from '../src/i18n.mjs';
const app=readFileSync(new URL('../src/app.mjs',import.meta.url),'utf8');
for(const msg of ['Select a visible object of the type required by this tool.','Cannot construct from these objects. Try different positions or objects.','Rotate the 3D view so the object is visible and not edge-on, then select it.','Choose a point on another object whose movement changes the first point.','Choose a point created on a plot using Point on object.','Enter 1, 2, 3 or 4 to choose a circle method.','Enter 1, 2 or 3 to choose a sphere method.','Enter a length greater than 0 and less than 1,000,000,000.'])test(msg,()=>{assert.ok(app.includes(`'${msg}'`));assert.equal(translated(msg,'en'),msg);assert.notEqual(translated(msg,'zh'),msg);});
test('surface construction distinguishes geometry limit from invalid operands',()=>{assert.ok(app.includes("if(!candidates.length){notice('Cannot construct from these objects. Try different positions or objects.');return;}if(objects.length+candidates.length>1000){notice('Spatial geometry limit reached.');return;}"));});
