import {readdirSync,readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {translated, translatedInputHint, localizeUI} from '../src/i18n.mjs';
const messages = [
 "Use a supported semantic constructor.",
 "Duplicate option.",
 "Options must be JSON numbers or strings.",
 "Positional references must precede options.",
 "Circular construction reference.",
 "Object no longer exists.",
 "Changing polygon vertices structurally is unsupported.",
 "This geometry is not an editable algebraic construction.",
 "Invalid Algebra expression.",
 "Incorrect plot expression syntax.",
 "Expected an expression string.",
 "Expected one equation.",
 "Expected one complex expression.",
 "Expected two vector components.",
 "Expected x, y and parameter.",
 "Polar radius must be a string.",
 "Expected Text(x, y, \"label\") or Node(x, y, \"label\").",
 "Text must be quoted.",
 "This construction has no supported semantic expression.",
 "Changing polygon vertex count would invalidate its derived edges.",
 "Changing derived geometry structure is unsupported.",
 "Unsupported constructor option.",
 "Reference count cannot change.",
 "Unknown construction reference.",
 "Unsupported semantic constructor.",
 "Coordinate constructors do not accept options.",
 "Invalid geometric coordinates.",
 "Text must be a JSON quoted string.",
 "Text must be a string.",
 "CircleDiameter requires two endpoints.",
 "CircleDiameter requires distinct points.",
 "TriangleCenter requires three geometric points.",
 "Parabola requires a point and directrix line.",
 "TangentCircle requires a point and circle.",
 "CircleIntersection requires a line and a circle.",
 "CircleCircleIntersection requires two circles.",
 "Locus requires a dependent point and its constrained driver.",
 "Transform requires transform= option.",
 "Invalid transformation.",
 "Invalid transformation reference roles.",
 "Source and transformation reference must differ.",
 "Invalid constrained-point source.",
 "Intersection objects must differ.",
 "No intersection found for these objects.",
 "Intersection branch does not exist.",
 "No tangent exists.",
 "Translate requires three references.",
 "Automatic slider names exhausted.",
 "A point needs two coordinate expressions.",

  "Width exceeds a selected object limit.",
  "Invalid slider pointer position.",
  "Restore blocked: deletion entry changed.",
  "Clamp lower bound exceeds upper bound.",
  "Modulo divisor cannot be zero.",
  "Invalid slider animation.",
  "Invalid argument list.",
  "Expression nesting is too deep.",
  "Unmatched closing parenthesis.",
  "Unclosed quoted argument.",
  "Unclosed expression parenthesis.",
  "Expression must contain 1–400 characters.",
  "Numeric literal out of range.",
  "Unsupported expression character.",
  "Incomplete expression.",
  "Missing closing parenthesis.",
  "Too many arguments.",
  "Missing function parenthesis.",
  "Incorrect function argument count.",
  "Expression result out of range.",
  "Expected number or parameter.",
  "Unexpected expression token.",
  "Unsupported programmable measurement.",
  "Measurement is outside its permitted range.",
  "Invalid algebra section.",
  "Too many sliders.",
  "Invalid slider definition.",
  "Slider and object names must be distinct.",
  "Invalid programmable measurement.",
  "Invalid measurement formula.",
  "Invalid or stale measurement value.",
  "Dilation factor cannot be zero.",
  "Invalid expression point.",
  "Expression point outside coordinate range.",
  "Stale expression point coordinates.",
  "Slider name is invalid or already in use.",
  "Name already in use.",
  "Coordinates must be within ±1,000,000.",
  "Specify branch=0 or branch=1 for this spatial intersection.",
  "This spatial constructor does not accept options.",
  "A spatial point needs three coordinate expressions.",
  "Invalid spatial coordinates.",
  "Invalid spatial transformation references.",
  "Specify a transformation amount.",
  "Enter an Algebra construction.",
  "Spatial scene is missing.",
  "Spatial geometry collection is missing.",
  "Spatial name is reserved or already in use.",
  "Unsupported spatial expression edit.",
  "Spatial expression must preserve the object type.",
  "Invalid clipboard dimension.",
  "Invalid clipboard slider identity.",
  "Invalid mixed clipboard.",
  "No compatible objects to paste.",
  "Invalid paste offset.",
  "Too many objects to paste.",
  "Invalid clipboard object identity.",
  "Invalid clipboard root selection.",
  "Missing clipboard root.",
  "Clipboard contains external dependency.",
  "Unrelated clipboard object.",
  "Unordered clipboard dependency.",
  "Invalid spatial clipboard.",
  "Unrelated spatial clipboard object.",
  "Invalid spatial clipboard plot identity.",
  "Region inequality must be at most 240 characters.",
  "Region inequality cannot be whitespace. Clear the input to remove it.",
  "Use one strict inequality, such as x^2+y^2<4 (no ≤, ≥, or chained comparisons).",
  "Unsupported region dimension.",
  "LaTeX label must contain 1–2000 characters.",
  "This LaTeX command is not allowed in drawing labels.",
  "Unsupported control character in LaTeX label.",
  "Local math renderer is not ready. Check that MathJax loaded.",
  "LaTeX syntax or command error. Correct the label before applying.",
  "LaTeX could not be converted into vector SVG.",
  "Math SVG geometry is invalid."
];
test('reviewed runtime validation messages translate and preserve English',()=>{
 for(const m of messages){assert.notEqual(translated(m,'zh'),m,m);assert.equal(translated(m,'en'),m);}
});
test('input hints cannot resolve inherited dictionary keys',()=>{
 for(const k of ['constructor','__proto__','toString'])assert.equal(translatedInputHint(k,'zh'),k);
});
test('dynamic attributes localize after insertion and are never resurrected after removal',()=>{
 const attrs=new Map([['title','Undo']]);
 const el={closest:()=>null,matches:()=>false,getAttribute:k=>attrs.get(k)??null,setAttribute:(k,v)=>attrs.set(k,v)};
 globalThis.NodeFilter={SHOW_TEXT:4};
 const root={ownerDocument:{createTreeWalker:()=>({nextNode:()=>false})},querySelectorAll:()=>[el]};
 localizeUI(root,'zh');assert.equal(attrs.get('title'),translated('Undo','zh'));
 attrs.delete('title');attrs.set('aria-label','Redo');localizeUI(root,'zh');assert.equal(attrs.has('title'),false);assert.equal(attrs.get('aria-label'),translated('Redo','zh'));
 attrs.set('placeholder','Undo');localizeUI(root,'zh');assert.equal(attrs.get('placeholder'),translated('Undo','zh'));
 localizeUI(root,'en');assert.equal(attrs.get('aria-label'),'Redo');assert.equal(attrs.get('placeholder'),'Undo');assert.equal(attrs.has('title'),false);
});

test('nested user-facing error messages and backup guidance remain localized',()=>{
 assert.equal(translated('Open failed: Planar dependency "B": Invalid slider definition.','zh'),'打开失败：二维依赖对象 "B"：滑块定义无效。');
 assert.equal(translated('Autosave unavailable: Invalid slider definition.. Use Save to download a backup.','zh'),'自动保存不可用：滑块定义无效。 请使用保存功能下载备份。');
 const original='Open failed: external error';assert.equal(translated(original,'en'),original);
 assert.equal(translated(original,'zh'),'打开失败：external error');
 assert.doesNotThrow(()=>translated('Open failed: '.repeat(10000)+'external error','zh'));
});

test('clipboard dependency errors are localized even when nested',()=>{
 assert.equal(translated('Missing clipboard dependency.','zh'),'缺少剪贴板依赖对象。');
 assert.equal(translated('Cyclic clipboard dependency.','zh'),'剪贴板依赖存在循环。');
});

 test('intersection complexity error is localized directly and through rejected move',()=>{
 const message='More than 10000 intersection roots; reduce the curve complexity.';
 assert.equal(translated(message,'zh'),'交点数量超过 10000，请降低曲线复杂度。');
 assert.equal(translated('Move rejected: '+message,'zh'),'移动被拒绝：交点数量超过 10000，请降低曲线复杂度。');
 assert.equal(translated(message,'en'),message);
 });

test('dynamic validation prefixes preserve mathematical and user-owned suffixes',()=>{
 for(const [prefix,expected] of [['Unknown symbol','未知符号'],['Unsupported complex function','不支持的复数函数'],['Name already in use','名称已被使用'],['Undefined parameter','未定义的参数'],['Unknown construction reference','未知的构造引用']]){
 const message=prefix+': A_1';assert.equal(translated(message,'zh'),expected+'：A_1');assert.equal(translated(message,'en'),message);
 }
});

test('dynamic construction, reference, diagram and export errors preserve source tokens',()=>{
 const pairs=[
 ['Expression must use line for this object, not segment replacement.','此对象的表达式必须使用 line，不能替换为 segment。'],
 ['Expression produces circle, not line.','表达式生成 circle，而非 line。'],
 ['length must be finite.','length 必须为有限数。'],
 ['label must be a string.','label 必须为字符串。'],
 ['point needs two coordinates and quoted text.','point 需要两个坐标及带引号的文本。'],
 ['circle requires 3 references.','circle 需要 3 个引用。'],
 ['Ambiguous spatial reference: A_1','空间引用不明确：A_1'],
 ['Duplicate object name: A_1','对象名称重复：A_1'],
 ['Invalid reference count for circle','circle 的引用数量无效。'],
 ['Invalid morphism labelT setting.','态射的 labelT 设置无效。'],
 ['Invalid construction anchors for circle.','circle 的构造锚点无效。'],
 ['Function sin requires parentheses.','函数 sin 需要括号。'],
 ['sin expects 1–2 arguments.','sin 需要 1–2 个参数。'],
 ['SVG export is unsupported by this browser.','此浏览器不支持 SVG 导出。'],
 ['tikz-cd: export is not round-trip safe: tikz-cd: arrow points to an empty cell.','tikz-cd：导出无法无损往返转换：tikz-cd：箭头指向空单元格。'],
 ['tikz-cd: arrow points to an empty cell.','tikz-cd：箭头指向空单元格。'],
 ['tikz-cd: unsupported arrow option: bend right','tikz-cd：不支持的箭头选项：bend right'],
 ['Move rejected: Moving this anchor would collapse A_1: degenerate source line.','移动被拒绝：移动此锚点会导致 A_1 退化：源直线退化。'],
 ['Cannot export LaTeX label "A_1": Invalid slider definition.','无法导出 LaTeX 标签 "A_1"：滑块定义无效。'],
 ];
 for(const [en,zh] of pairs){assert.equal(translated(en,'zh'),zh,en);assert.equal(translated(en,'en'),en);}
});

test('Plot validation errors remain localized when surfaced as render failures',()=>{
 for(const [en,zh] of [['Invalid plot viewport.','绘图视口无效。'],['Unsupported plot quality.','不支持的绘图质量。'],['Invalid plot evaluation budget.','绘图计算预算无效。'],['Invalid subdivision limit.','细分次数上限无效。']]){
  assert.equal(translated(en,'zh'),zh);assert.equal(translated(en,'en'),en);
  assert.equal(translated('3D rendering failed: '+en,'zh'),'三维渲染失败：'+zh);
 }
});

 test('bulk validation bounds preserve numerical precision and translate the field caption',()=>{
 for(const [label,zh] of [['Opacity','不透明度'],['Width','线宽'],['Size','大小']]){
  const original=`${label}: 0.1–100.`;
  assert.equal(translated(original,'zh'),`${zh}：0.1–100。`);
  assert.equal(translated(original,'en'),original);
 }
 assert.equal(translated('User name: 0.1–100.','zh'),'User name: 0.1–100.');
 });
 test('all direct production error literals have translations except isolated GPU probe diagnostics',()=>{
 const root=new URL('../src/',import.meta.url);
 for(const name of readdirSync(root).filter(n=>n.endsWith('.mjs')&&!['gpu_expression3d.mjs','gpu_sampling_probe3d.mjs'].includes(n))){
  const source=readFileSync(new URL(name,root),'utf8');
  for(const [,quote,message] of source.matchAll(/throw (?:new )?(?:Error|TypeError|RangeError)\((['"])((?:(?!\1)[^\n])*)\1\)/g)){
   assert.notEqual(translated(message,'zh'),message,`${name}: ${message}`);
   assert.equal(translated(message,'en'),message);
  }
 }
 });
