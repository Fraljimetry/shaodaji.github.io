import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../user-guide.html', import.meta.url),'utf8');
test('tutorial gallery remains removed while the guide is reorganized',()=>{
 assert.doesNotMatch(html, /[?&]example=|class="gallery"|Editable example projects|可编辑的示例项目/);
 assert.match(html, /id="start"[\s\S]*?Quick start/);
 assert.match(html, /id="start"[\s\S]*?快速开始/);
});
test('tutorial function tables remain left aligned',()=>{
 assert.match(readFileSync(new URL("../docs/reference/documentation.css", import.meta.url),"utf8"), /th,td\{text-align:left/);
});
