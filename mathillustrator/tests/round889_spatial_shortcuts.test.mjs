import test from 'node:test';
import assert from 'node:assert/strict';
import {canvasShortcut,SPATIAL_TOOL_SHORTCUTS,spatialShortcutForTool} from '../src/keyboard_shortcuts.mjs';
test('spatial shortcuts select only equivalent tools and leave planar shortcuts alone',()=>{
 const canvas={};
 for(const [key,tool] of Object.entries(SPATIAL_TOOL_SHORTCUTS)){
  assert.equal(canvasShortcut({key},canvas,canvas,false,true),tool);
  assert.equal(spatialShortcutForTool[tool],key.toUpperCase());
 }
 for(const key of ['r','f','n','m','t'])assert.equal(canvasShortcut({key},canvas,canvas,false,true),null);
 assert.equal(canvasShortcut({key:'h'},canvas,canvas),'pan');
 for(const flag of ['defaultPrevented','ctrlKey','metaKey','altKey','shiftKey','isComposing','repeat'])assert.equal(canvasShortcut({key:'p',[flag]:true},canvas,canvas,false,true),null);
 assert.equal(canvasShortcut({key:'p'},{tagName:'INPUT'},canvas,false,true),null);
});
