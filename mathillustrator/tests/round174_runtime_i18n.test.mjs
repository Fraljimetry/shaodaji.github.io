import {readFileSync} from "node:fs";
import test from 'node:test';
import assert from 'node:assert/strict';
import { translated } from '../src/i18n.mjs';

test('Round 174 construction and native dialog strings are translated',()=>{
 for(const text of [
  'Choose a center point.', 'Choose an existing circle.',
  'Double and Wavy lines support four basic arrowhead options.',
  'Start a new illustration? Download the current project first if needed.',
  'Number of polygon sides (3–100):',
  'The locally saved project is invalid.',
  'JPEG cannot preserve transparency; choose PNG, WebP or SVG.'
 ]){
  assert.notEqual(translated(text,'zh'),text,text);
  assert.equal(translated(text,'en'),text);
 }
});

test('Round 174 interpolated notifications preserve counts and English originals',()=>{
 assert.equal(translated('Label exceeds 2000 characters. Nothing was added.','zh'),'标签超过 2000 字符，未添加对象。');
 assert.equal(translated('Deleted 3 objects. Restore them under Recently Deleted.','zh'),'已删除 3 个对象，可在最近删除中恢复。');
 assert.equal(translated('Deleted 3 objects. Restore them under Recently Deleted.','en'),'Deleted 3 objects. Restore them under Recently Deleted.');
 assert.match(translated('Open failed: Project JSON exceeds 12 MB safety limit.','zh'),/^打开失败：/);
});

test('canonical exact translation table has unique keys and preserves common plot terminology',()=>{
 const source=readFileSync(new URL('../src/i18n.mjs',import.meta.url),'utf8');
 const table=source.match(/const zh=Object\.freeze\((\{[\s\S]*?\n\})\);/)?.[1];
 assert.ok(table,'one canonical literal translation table');
 const keys=[...table.matchAll(/^\s*("(?:[^"\\]|\\.)*")\s*:/gm)].map(m=>JSON.parse(m[1]));
 assert.equal(keys.length,new Set(keys).size,'duplicate dictionary keys');
 assert.equal(keys.length,Object.keys(JSON.parse(table)).length);
 assert.doesNotMatch(source,/Object\.assign\(zh\b|\bzhExtra\b/);
 for(const [label,expected] of Object.entries({'Density':'密度','Normalize lengths':'归一化长度','Resolution':'分辨率','Centered half-range':'中心对称半宽','Region inequality':'区域不等式','Color scheme':'着色方案','Height represents':'高度表示'})){
  assert.equal(translated(label,'zh'),expected,label);
  assert.equal(translated(label,'en'),label);
 }
});

test('unknown translation keys remain literal, including inherited object keys',()=>{
 for(const key of ['constructor','__proto__','toString','hasOwnProperty','valueOf']){
  assert.equal(translated(key,'zh'),key);
  assert.equal(translated(`Open failed: ${key}`,'zh'),`打开失败：${key}`);
 }
});

test("Slider validation messages are localized",()=>{
 for(const message of ["Use Slider(min, max[, step, value, speed, mode]).", "Slider requires 2–6 nonempty arguments.", "Slider mode must be periodic, oscillatory, or once.", "Slider changed or locked.", "Invalid or duplicate slider name.", "Speed must be between 0.05 and 10 cycles/s."]){assert.notEqual(translated(message,"zh"),message);assert.equal(translated(message,"en"),message);}
});

test("Construction, editing and export validation messages are localized",()=>{
 for(const message of ["2D region value must be finite and within ±1,000,000.", "3D plot changed or locked while editing.", "3D plot changed.", "Bend range: −5 to 5.", "Browser canvas is unavailable for plot coloring.", "Canvas 2D unavailable.", "Choose a distinct point.", "Choose a distinct second point.", "Choose a visible constraint object from a non-edge-on view.", "Choose a visible eligible reference object.", "Choose noncollinear points.", "Choose two straight objects or circles.", "Closed spline cannot duplicate the first vertex.", "Construction has a repeated consecutive vertex.", "Example file unavailable.", "Font size must be 5–200.", "Image export canceled: the illustration, viewport or export dialog changed during rendering. Export again.", "Invalid constraint parameter.", "Invalid restored identifier.", "Invalid spherical angles.", "JPEG cannot represent transparency. Turn off transparent export or choose PNG/WebP/SVG.", "Label distance must be 0–200 px.", "Label position must be 0.05–0.95.", "Label shift must be between −300 and 300 px.", "No editable objects for this style.", "No unique intersection: lines may be parallel or segments/rays may not cross.", "Object changed while editing. Please reselect it.", "Plot evaluation budget exceeded. Image export is disabled for this incomplete view; narrow the viewport, lower plot detail, or simplify the expression.", "Point size must be 1–100.", "Polygon vertex limit reached.", "Project changed while loading example.", "Raster output exceeds the 36-megapixel / 16384-pixel limit. Lower export resolution or resize the viewport.", "SVG rasterization failed.", "Selected object cannot be edited.", "Selection changed while editing.", "Source point or line is invalid.", "Spatial object changed or locked.", "Spatial object changed.", "Stale object control.", "These circles do not have a unique crossing.", "These circles do not intersect at a unique point or pair.", "These objects have no intersection in their selected domains.", "These straight objects do not cross on their selected domains.", "TikZ export is unavailable for a visible unsupported object or label. Use SVG or JSON instead.", "Numeric value must be finite."]){assert.notEqual(translated(message,"zh"),message);assert.equal(translated(message,"en"),message);}
});
