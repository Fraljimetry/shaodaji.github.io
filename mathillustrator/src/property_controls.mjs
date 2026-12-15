import {MAX_OBJECT_NAME_LENGTH,xmlTextSafe} from './object_naming.mjs?cut=round31931256615146384710518366676';
import {parseCurveExpression as r50ParseExpr} from './plot_modes.mjs?cut=round31931256615146384710518366676';
import {compileRegionCondition} from './region_condition.mjs?cut=round31931256615146384710518366676';
import {parse3DRangeExpression} from './plot3d.mjs?cut=round31931256615146384710518366676';
import {translated} from './i18n.mjs?cut=round31931256615146384710518366676';

// Capability adapters decide mathematical roles; common controls decide layout.
export function appearanceCapabilities({point=false,raster=false,fill=false,opacity=false,range=false}={}){
 return Object.freeze({size:Boolean(point),width:!point&&!raster,fill:Boolean(fill),opacity:Boolean(opacity),range:Boolean(range)});
}

export function rangeHint(opts={}){
 if(opts.hint)return opts.hint;
 const {min,max}=opts;
 if(min!==undefined&&max!==undefined)return `Range: ${min}–${max}`;
 if(min!==undefined)return `Minimum: ${min}`;
 if(max!==undefined)return `Maximum: ${max}`;
 return '';
}
// Numeric editors share the sandboxed plotting expression grammar; no eval.
// Persist only evaluated numbers so old JSON projects remain compatible.
export function numericExpression(raw,{min=-Infinity,max=Infinity,integer=false}={}){
 if(!String(raw).trim())throw Error('Numeric value is required.');
 const value=r50ParseExpr(String(raw),[])({});
 if(!Number.isFinite(value))throw Error('Numeric value must be finite.');
 if(value<min||value>max)throw Error(`Value must be within ${min}–${max}.`);
 if(integer&&!Number.isInteger(value))throw Error('A whole number is required.');
 return value;
}

// One display contract for initial and synchronized read-only measurements.
export function formatMeasurement(value){
 return Number.isFinite(value)?String(Number(value.toPrecision(7))):'—';
}

// Arithmetic fields need letters, minus, operators and parentheses on mobile.
export function configureMathInput(input){
 input.inputMode='text';input.setAttribute('autocapitalize','off');
 input.setAttribute('autocorrect','off');input.setAttribute('autocomplete','off');
 input.spellcheck=false;return input;
}

// Native mobile selection handles cannot reliably reach horizontally clipped text.
// Keep the same single-line editor and move its real selection without committing.
export function moveExpressionCaret(input, direction){
 if(input.disabled||input.readOnly)return;
 const start=input.selectionStart??0,end=input.selectionEnd??start,length=input.value.length;
 const pos=direction==='start'?0:direction==='end'?length:direction==='left'?Math.max(0,start-(start===end?1:0)):Math.min(length,end+(start===end?1:0));
 input.focus({preventScroll:true});input.setSelectionRange(pos,pos);
 if(pos===0){input.scrollLeft=0;if(input.tagName==='TEXTAREA')input.scrollTop=0;}
 if(pos===length){input.scrollLeft=input.scrollWidth;if(input.tagName==='TEXTAREA')input.scrollTop=input.scrollHeight;}
 input.dispatchEvent(new Event('expression-caret-change'));
}
// Preserve the original editor and its native change/commit lifecycle.
export function insertExpressionSymbol(input,symbol){
 if(input.disabled||input.readOnly||!symbol)return;
 const start=input.selectionStart??input.value.length,end=input.selectionEnd??start;
 input.focus({preventScroll:true});
 input.setRangeText(symbol,start,end,'end');
 if(input.selectionEnd===input.value.length)input.scrollLeft=input.scrollWidth;
 input.dispatchEvent(new Event('input',{bubbles:true}));
}
export function addExpressionCaretControls(document,wrap,inputs,language){
 const fields=Array.isArray(inputs)?inputs:[inputs];let input=fields[0];
 for(const field of fields)field.addEventListener('focus',()=>{input=field;});
 const toolbar=document.createElement('div');toolbar.className='expression-caret-controls';
 let symbolsExpanded=false;
 // The expanded editor is an isolated draft; only Apply copies into the
 // original control. Properties must not commit during the focus transfer.
 const dialog=document.createElement('dialog');dialog.className='expression-edit-dialog';
 const editor=configureMathInput(document.createElement('textarea'));editor.rows=4;
 const editorTools=document.createElement('div');editorTools.className='expression-edit-tools';
 const heading=document.createElement('h3'),actionsRow=document.createElement('div');actionsRow.className='expression-edit-actions';
 const apply=document.createElement('button'),cancel=document.createElement('button');apply.type=cancel.type='button';apply.className='expression-edit-apply';
 const edit=document.createElement('button');edit.type='button';edit.className='expression-edit-open';
 let editing=null,originalSelection=null;
 const view=document.defaultView;
 const syncEditorViewport=()=>{
  const vv=view?.visualViewport;
  dialog.classList.toggle('expression-edit-short-wide',!!vv&&Math.abs(vv.scale-1)<=.01&&vv.height<240&&vv.width>=500);
  if(!vv||Math.abs(vv.scale-1)>.01){for(const key of ['top','left','width','height'])dialog.style.removeProperty('--editor-'+key);return;}
  for(const [key,value] of Object.entries({top:vv.offsetTop,left:vv.offsetLeft,width:vv.width,height:vv.height}))dialog.style.setProperty('--editor-'+key,`${value}px`);
 };
 const trackEditorViewport=(on)=>{const method=on?'addEventListener':'removeEventListener';view?.visualViewport?.[method]('resize',syncEditorViewport);view?.visualViewport?.[method]('scroll',syncEditorViewport);view?.[method]('resize',syncEditorViewport);};
 const labelEditor=()=>{heading.textContent=translated('Edit full expression',language());editor.setAttribute('aria-label',heading.textContent);dialog.setAttribute('aria-label',heading.textContent);edit.textContent=translated('Edit formula',language());edit.setAttribute('aria-label',heading.textContent);apply.textContent=translated('Apply expression',language());cancel.textContent=translated('Cancel',language());};
 labelEditor();for(const field of fields)field.addEventListener('focus',labelEditor);
 const finish=(accept)=>{
  if(!editing)return;const field=editing;editing=null;
  const start=editor.selectionStart,end=editor.selectionEnd;
  if(accept){field.value=editor.value.replace(/\r?\n/g,' ');}
  trackEditorViewport(false);dialog.close();dialog.remove();field.focus({preventScroll:true});
  if(accept)field.setSelectionRange(start,end);else if(originalSelection)field.setSelectionRange(...originalSelection);
  originalSelection=null;delete field.dataset.expandedExpressionEditing;
  if(accept)field.dispatchEvent(new Event('input',{bubbles:true}));
 };
 const openEditor=()=>{
  if(input.disabled||input.readOnly||editing)return;
  editing=input;input.dataset.expandedExpressionEditing='true';editor.value=input.value;
  const start=input.selectionStart??input.value.length,end=input.selectionEnd??start;
  originalSelection=[start,end];document.body.append(dialog);syncEditorViewport();trackEditorViewport(true);dialog.showModal();editor.focus({preventScroll:true});editor.setSelectionRange(start,end);
 };
 apply.addEventListener('click',()=>finish(true));cancel.addEventListener('click',()=>finish(false));
 dialog.addEventListener('cancel',e=>{e.preventDefault();finish(false);});
 actionsRow.append(cancel,apply);dialog.append(heading,editor,editorTools,actionsRow);

 const symbolButtons=[];let symbolPage=0;
 const pageButton=()=>{const b=document.createElement('button');b.type='button';b.className='expression-symbol-page';b.hidden=true;return b;};
 const inlinePage=pageButton(),modalPage=pageButton();
 const renderPage=(buttons,page,visible,next)=>{for(const [i,b] of buttons.entries())b.hidden=!visible||Math.floor(i/3)!==page;next.hidden=!visible;next.textContent=`${page+1}/3 ›`;next.setAttribute('aria-label',`${translated('Symbols',language())} ${page+1}/3`);};
 const setSymbols=visible=>{symbolsExpanded=visible;symbolPage=0;toolbar.classList.toggle('expression-symbols-open',visible);renderPage(symbolButtons,symbolPage,visible,inlinePage);symbolToggle.setAttribute('aria-expanded',String(visible));};
 const toggleSymbols=()=>setSymbols(!symbolsExpanded);
 const symbolToggle=document.createElement('button');symbolToggle.type='button';symbolToggle.className='expression-symbol-toggle';symbolToggle.setAttribute('aria-expanded','false');
 const localizeSymbols=()=>{const label=translated('Show or hide mathematical symbols',language());symbolToggle.textContent=translated('Symbols',language());symbolToggle.setAttribute('aria-label',label);symbolToggle.title=label;};localizeSymbols();for(const field of fields)field.addEventListener('focus',()=>{localizeSymbols();setSymbols(false);});
 function bindTap(button,activate){
  button.addEventListener('pointerdown',e=>e.preventDefault());
  button.addEventListener('mousedown',e=>e.preventDefault());
  let touch=null;
  button.addEventListener('touchstart',e=>{const t=e.changedTouches[0];touch=e.touches.length===1?{id:t.identifier,x:t.clientX,y:t.clientY}:null;if(touch)e.preventDefault();},{passive:false});
  button.addEventListener('touchcancel',()=>{touch=null;});
  button.addEventListener('touchend',e=>{const t=Array.from(e.changedTouches).find(t=>t.identifier===touch?.id);const tap=t&&Math.hypot(t.clientX-touch.x,t.clientY-touch.y)<=8;touch=null;if(tap){e.preventDefault();activate();}},{passive:false});
  button.addEventListener('click',activate);
 }
 // The modal has its own selection and collapsed symbol shortcuts.
 const modalSymbols=[];let modalSymbolPage=0;
 const modalToggle=document.createElement('button');modalToggle.type='button';modalToggle.className='expression-modal-toggle';modalToggle.textContent='±';modalToggle.setAttribute('aria-expanded','false');
 const setModalSymbols=visible=>{modalSymbolPage=0;editorTools.classList.toggle('expression-symbols-open',visible);modalToggle.setAttribute('aria-expanded',String(visible));renderPage(modalSymbols,modalSymbolPage,visible,modalPage);};
 for(const [direction,glyph,label] of [['start','|←','Move caret to start'],['left','←','Move caret left'],['right','→','Move caret right'],['end','→|','Move caret to end']]){
  const b=document.createElement('button');b.type='button';b.textContent=glyph;b.classList.add('expression-caret-key');
  const localize=()=>{b.setAttribute('aria-label',translated(label,language()));b.title=translated(label,language());};localize();for(const field of fields)field.addEventListener('focus',localize);
  bindTap(b,()=>moveExpressionCaret(editor,direction));editorTools.append(b);
 }
 const localizeModalToggle=()=>{const label=translated('Show or hide mathematical symbols',language());modalToggle.setAttribute('aria-label',label);modalToggle.title=label;};localizeModalToggle();for(const field of fields)field.addEventListener('focus',localizeModalToggle);
 bindTap(modalToggle,()=>setModalSymbols(modalToggle.getAttribute('aria-expanded')!=='true'));editorTools.append(modalToggle);
 for(const glyph of ['(',')','+','-','*','/','^']){const b=document.createElement('button');b.type='button';b.textContent=glyph;b.className='expression-symbol';b.hidden=true;modalSymbols.push(b);bindTap(b,()=>insertExpressionSymbol(editor,glyph));editorTools.append(b);}
 bindTap(modalPage,()=>{modalSymbolPage=(modalSymbolPage+1)%3;renderPage(modalSymbols,modalSymbolPage,true,modalPage);});editorTools.append(modalPage);
 for(const field of fields)field.addEventListener('focus',()=>setModalSymbols(false));
 bindTap(edit,openEditor);bindTap(symbolToggle,toggleSymbols);
 const actions=[['start','|←','Move caret to start'],['left','←','Move caret left'],['right','→','Move caret right'],['end','→|','Move caret to end'],...['(',')','+','-','*','/','^'].map(symbol=>['symbol',symbol,symbol])];
 for(const [direction,glyph,label] of actions){
  const button=document.createElement('button');button.type='button';button.textContent=glyph;
  const localize=()=>{button.setAttribute('aria-label',translated(label,language()));button.title=translated(label,language());};localize();
  for(const field of fields)field.addEventListener('focus',localize);
  if(direction==='symbol'){button.classList.add('expression-symbol');button.hidden=true;symbolButtons.push(button);}else button.classList.add('expression-caret-key');
  const activate=()=>{if(direction==='symbol')insertExpressionSymbol(input,glyph);else moveExpressionCaret(input,direction);};
  bindTap(button,activate);
  if(direction==='end'){toolbar.append(button,edit,symbolToggle);continue;}
  toolbar.append(button);
 }
 bindTap(inlinePage,()=>{symbolPage=(symbolPage+1)%3;renderPage(symbolButtons,symbolPage,true,inlinePage);});toolbar.append(inlinePage);
 wrap.after(toolbar);
}

// DOM controls depend on injected UI services, never on application document state.
export function createPropertyControls({document,language,notice,appendColorSwatches}){
function field(parent,label,value,type,onChange,opts={}){
 const wrap=document.createElement('label');wrap.className='field'+(type==='multiline'?' multiline-field':'');
 // Formula editors have their own inline layout; names and arbitrary text keep their existing layout.
 if(type==='text'&&parent.classList.contains('properties')&&(/^(?:Expression|.* expression|Transformation amount)$/i.test(label)||/^(?:f\(x\)|F\(x, y\)|F\(z\)|[rxy]\(t\)|[XY]\(x, y\)|f\(x, y\)|[xyzrθρφ]\(u, v\)|[zθρφ]\(t\)|F\(x, y, z\)|[XYZ]\(x, y, z\))$/.test(label)))wrap.classList.add('formula-expression-field');
 wrap.textContent=label;wrap.dataset.propertyLabel=label;
 const input=document.createElement(type==='multiline'?'textarea':'input');
 if(type!=='multiline')input.type=type==='number'?'text':type;else{input.rows=3;input.spellcheck=false;input.setAttribute('aria-label',label);}
 input.value=String(value??'');if(type==='number'){configureMathInput(input);input.dataset.numericExpression='true';}if(wrap.classList.contains('formula-expression-field'))configureMathInput(input);if(opts.step)input.step=opts.step;
 if(opts.min!==undefined)input.min=opts.min;
 if(opts.max!==undefined)input.max=opts.max;
 const hint=rangeHint(opts);if(hint){wrap.title=translated(hint,language());input.title=translated(hint,language());}
 let accepted=input.value;
 input.addEventListener('properties-synced',event=>{accepted=event.detail.value;});
 input.onchange=()=>{
  if(input.dataset.expandedExpressionEditing)return;
  if(type==='number'&&!input.value.trim()){notice('Numeric value is required.');input.value=accepted;return;}
  const next=input.value;
  // A blur after an already committed change must not rebuild Properties or
  // detach the list-row/button receiving that same pointer gesture.
  if(next===accepted)return;
  let parsed=next;
  try{if(type==='number')parsed=numericExpression(next,{min:opts.min??-Infinity,max:opts.max??Infinity,integer:opts.step===1});}
  catch(error){notice(error.message);input.value=accepted;return;}
  if(onChange(parsed)===false)input.value=accepted;
  else{accepted=type==='number'?String(parsed):next;input.value=accepted;}
 };
 // setRangeText changes the draft but may not cause native change on blur.
 // Reuse the same accepted-value guard and validation for symbol-only edits.
 if(wrap.classList.contains('formula-expression-field'))input.addEventListener('blur',()=>{if(input.value!==accepted)input.onchange();});
 if(type==='number'&&opts.precision){
  const compact=()=>{input.value=formatMeasurement(Number(accepted));};
  compact();
  input.addEventListener('focus',()=>{input.value=accepted;});
  input.addEventListener('properties-synced',()=>{if(document.activeElement!==input)compact();});
  input.addEventListener('blur',()=>queueMicrotask(()=>{if(document.activeElement!==input)compact();}));
 }
 wrap.append(input);parent.append(wrap);
 if(wrap.classList.contains('formula-expression-field'))addExpressionCaretControls(document,wrap,input,language);
 return input;
}
// Bound editors accept the same strict arithmetic grammar as plot formulas.
// A centered region is defined by one positive half-width and never stored as
// an additional mutable setting: imported/exported files keep numeric bounds.
function installCenteredRegionEditor(container,inputs,commit,parseBound,conditionValue,conditionCommit,dimension){
 const row=document.createElement('div');row.className='region-extras';
 const label=document.createElement('label');label.className='field';label.dataset.propertyLabel='Centered half-range';label.textContent='Centered half-range';
 const radius=document.createElement('input');radius.type='text';configureMathInput(radius);radius.placeholder='4pi';radius.setAttribute('aria-label','Centered half-range');radius.title='Enter a positive half-range to set ±R along every axis.';
 const conditionLabel=document.createElement('label');conditionLabel.className='field';conditionLabel.dataset.propertyLabel='Region inequality';conditionLabel.textContent='Region inequality';
 const region=document.createElement('input');region.type='text';configureMathInput(region);region.value=conditionValue||'';region.placeholder=dimension===3?'x^2+y^2+z^2<16':'x^2+y^2<16';
 region.setAttribute('aria-label','Region inequality');region.title='Strict condition, e.g. x^2+y^2<4. Press Enter to apply; empty means unrestricted.';
 function useRadius(){
  let value;try{value=parseBound(radius.value);}catch(err){notice(err.message);return;}
  if(!(value>0)){notice('Centered half-range must be positive.');return;}
  for(const axis of new Set(Object.keys(inputs).map(k=>k[0]))){inputs[axis+'Min'].value=String(-value);inputs[axis+'Max'].value=String(value);}
  commit();
 }
 radius.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.isComposing){event.preventDefault();event.stopPropagation();useRadius();}});
 region.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.isComposing){event.preventDefault();event.stopPropagation();
  try{compileRegionCondition(region.value,dimension);}catch(err){notice(err.message);return;}
  conditionCommit(region.value);
 }});
 label.append(radius);conditionLabel.append(region);row.append(label,conditionLabel);container.append(row);
}
function installPlotRegionKeys(container,inputs,commit,{parseBound=parse3DRangeExpression,conditionValue="",conditionCommit=()=>{},dimension=3}={}){
 const axes=[...new Set(Object.keys(inputs).map(k=>k[0]))];
 for(const input of Object.values(inputs)){
  const caption=input.closest('label');
  caption.title=translated('Double-click this label to fill symmetric ranges for all axes; Enter to redraw.',language());
  caption.addEventListener('dblclick',event=>{
   if(input.disabled||event.target!==caption)return;
   const raw=input.value.trim();let numeric;
   try{numeric=raw?parseBound(raw):NaN;}catch{numeric=NaN;}
   if(!Number.isFinite(numeric)){notice('Enter a finite bound first.');return;}
   const radius=Math.abs(numeric);
   if(!radius){notice('Symmetric range must have nonzero width.');return;}
   for(const axis of axes){inputs[axis+'Min'].value=String(-radius);inputs[axis+'Max'].value=String(radius);}
  });
  input.addEventListener('keydown',event=>{
   if(event.key!=='Enter'||event.isComposing)return;
   event.preventDefault();event.stopPropagation();commit();
  });
 }
 installCenteredRegionEditor(container,inputs,commit,parseBound,conditionValue,conditionCommit,dimension);
}
// Shared Properties controls; callers supply only scene-specific storage and limits.
function propertyChoice(root,label,choices,value,change,disabled=false){
 const row=document.createElement('label');row.className='field';row.dataset.propertyLabel=label;row.textContent=label;
 const select=document.createElement('select');select.setAttribute('aria-label',label);
 for(const [key,name] of choices){const option=document.createElement('option');option.value=key;option.textContent=name;select.append(option);}
 select.value=value;select.disabled=disabled;let accepted=select.value;select.addEventListener('properties-synced',event=>{accepted=String(event.detail.value);});select.onchange=()=>{if(change(select.value)===false)select.value=accepted;else accepted=select.value;};row.append(select);root.append(row);return select;
}
function propertyCheck(root,label,value,change){
 const row=document.createElement('label');row.className='check';row.dataset.propertyLabel=label;const input=document.createElement('input');input.type='checkbox';input.checked=!!value;input.setAttribute('aria-label',label);let accepted=input.checked;input.addEventListener('properties-synced',event=>{accepted=Boolean(event.detail.value);});input.onchange=()=>{if(change(input.checked)===false)input.checked=accepted;else accepted=input.checked;};row.append(input,document.createTextNode(' '+label));root.append(row);return input;
}
function propertyName(root,object,objects,edit){
 return field(root,'Name',object.name,'text',v=>edit(live=>{const name=v.trim();if(!name||name.length>MAX_OBJECT_NAME_LENGTH||!xmlTextSafe(name)||objects().some(a=>a.id!==live.id&&a.name===name))throw Error('Object names must be unique and nonempty.');live.name=name;}));
}
function vectorOptions(root,object,edit,max){
 const pair=document.createElement('div');pair.className='property-check-number-pair';root.append(pair);
 propertyCheck(pair,'Normalize lengths',object.normalized,v=>edit(live=>{live.normalized=v;}));
 field(pair,'Density',object.density,'number',v=>edit(live=>{live.density=v;}),{min:3,max,step:1});
}
function boundsFields(container,keys,bounds,optional=false){
 const inputs={};for(const key of keys){const label=key.replace(/Min$/,' min').replace(/Max$/,' max');const input=field(container,label,bounds[key],'text',()=>true,{hint:optional?'Leave empty for no bound. Press Enter to apply.':'Finite arithmetic expression; min must be less than max.'});input.onchange=()=>{};configureMathInput(input);input.dataset.acceptedBound=String(bounds[key]??'');if(optional)input.placeholder=key.endsWith('Min')?'−∞':'+∞';inputs[key]=input;}return inputs;
}
function commitBounds(inputs,parseBound,commit,optional=false){
 const restore=()=>{for(const input of Object.values(inputs))input.value=input.dataset.acceptedBound;};
 try{
  const values={};for(const [key,input] of Object.entries(inputs)){if(optional&&!input.value.trim())continue;values[key]=parseBound(input.value);}
  for(const key of Object.keys(values).filter(k=>k.endsWith('Min'))){const max=values[key.replace(/Min$/,'Max')];if(max!==undefined&&!(values[key]<max))throw Error('Finite arithmetic expression; min must be less than max.');}
  const unchanged=Object.entries(inputs).every(([key,input])=>values[key]=== (input.dataset.acceptedBound===''?undefined:Number(input.dataset.acceptedBound)));
  if(unchanged||commit(values)===false){restore();return;}
  for(const [key,input] of Object.entries(inputs)){input.value=String(values[key]??'');input.dataset.acceptedBound=input.value;}
 }catch(error){notice(error.message);restore();}
}
function parameterRanges(root,keys,object,parseBound,edit){
 const grid=document.createElement('div');grid.className='parametric-range-grid';grid.setAttribute('role','group');grid.setAttribute('aria-label','Parameter ranges');root.append(grid);
 const inputs=boundsFields(grid,keys,object);const commit=()=>commitBounds(inputs,parseBound,values=>edit(live=>Object.assign(live,values)));
 for(const input of Object.values(inputs))input.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.isComposing){event.preventDefault();event.stopPropagation();commit();}});
 return grid;
}
function drawingRegion(root,bounds,{dimension,parseBound,commit,conditionValue,conditionCommit,disabled=false}){
 const block=document.createElement('div');block.className='plot-region-editor';block.setAttribute('role','group');block.setAttribute('aria-label','Drawing region');
 const keys=(dimension===3?['x','y','z']:['x','y']).flatMap(axis=>[axis+'Min',axis+'Max']);const inputs=boundsFields(block,keys,bounds,dimension===2);
 installPlotRegionKeys(block,inputs,()=>commitBounds(inputs,parseBound,commit,dimension===2),{dimension,parseBound,conditionValue,conditionCommit});
 if(disabled)for(const input of block.querySelectorAll('input'))input.disabled=true;root.append(block);
}
function colorControls(slot,{label,value,scope,property,disabled,apply}){
 const picker=field(slot,label,value,'color',apply);picker.disabled=disabled;
 const swatches=appendColorSwatches(slot,{scope,property,caption:label+' colors',apply});for(const button of swatches.querySelectorAll('button'))button.disabled=disabled;
 if(disabled){picker.parentElement.title=swatches.title='This color scheme uses automatic colors.';}
 return {picker,swatches};
}
// Shared inspector composition. Storage and edit transactions belong to callers.
function appearanceGroup(root,{compact=false,legacyClass='',label='Object appearance'}={}){
 const grid=document.createElement('div');grid.className='style-controls-grid'+(legacyClass?' '+legacyClass:'');
 grid.setAttribute('role','group');grid.setAttribute('aria-label',label);
 if(compact)grid.classList.add('compact-single-style');
 const slots=new Map();
 function slot(name){if(slots.has(name))throw Error('Duplicate appearance slot: '+name);const e=document.createElement('div');e.className='style-slot style-'+name;grid.append(e);slots.set(name,e);return e;}
 function finish(){
  const names=[...slots.keys()];
  const simple=names.includes('stroke')&&names.every(name=>['stroke','opacity','width','pointsize','color-range'].includes(name));
  if(simple){
   // Isolate this layout from the historical multi-slot grid cascade.
   grid.classList.remove('style-controls-grid','compact-single-style');
   grid.classList.add('shared-stroke-appearance');
   const numbers=document.createElement('div');numbers.className='shared-appearance-numbers';
   for(const name of ['opacity','width','pointsize','color-range'])if(slots.has(name))numbers.append(slots.get(name));
   grid.append(numbers);
  }else if(!slots.has('fill'))grid.classList.add('stroke-only-grid');
  root.append(grid);return grid;
 }
 return {grid,slot,finish};
}
function labelEditor(root,{mode='plain',value='',changeMode,changeValue,multiline=false}){
 const format=propertyChoice(root,'Label format',[['plain','Plain text'],['latex','LaTeX math']],mode,changeMode);
 const input=field(root,'Label',value,multiline?'multiline':'text',changeValue);if(!multiline)input.closest('label').classList.add('short-label-field');
 return {format,input};
}
// Shared coordinate layout and focus precision; adapters own commits.
function coordinateGrid(root,dimension){
 const grid=document.createElement('div');grid.className='twocol point-coordinate-grid'+(dimension===3?' spatial-coordinate-grid':'');
 root.append(grid);return grid;
}
function coordinateInput(grid,axis,{read,format,editable=true,expression=false}){
 const row=document.createElement('label');row.textContent=axis;
 const input=document.createElement('input');input.type='text';configureMathInput(input);input.dataset.numericExpression=String(!expression);
 input.setAttribute('aria-label',axis.toUpperCase()+' coordinate'+(expression?' or expression':''));
 input.value=format(read());input.disabled=!editable;
 input.addEventListener('focus',()=>{input.value=String(read());});
 input.addEventListener('blur',()=>queueMicrotask(()=>{if(document.activeElement!==input)input.value=format(read());}));
 row.append(input);grid.append(row);return input;
}
// Both inspectors expose exact stored expressions only during editing.
function expressionPrecision(input,{readExact,sync}){
 input.addEventListener('focus',()=>{
  const full=readExact();if(full==null)return;
  input.value=full;input.dispatchEvent(new CustomEvent('properties-synced',{detail:{value:full}}));
 });
 input.addEventListener('blur',()=>queueMicrotask(()=>{if(document.activeElement!==input)sync();}));
}
function measurementField(root,label,value){
 const row=document.createElement('label');row.className='field measurement-field';row.dataset.propertyLabel=label;row.textContent=label;
 const input=document.createElement('input');input.type='text';input.readOnly=true;input.className='measurement-value';
 input.value=formatMeasurement(value);input.setAttribute('aria-label',label);input.setAttribute('aria-readonly','true');
 row.append(input);root.append(row);return input;
}
function opacityControl(slot,value,apply){return field(slot,'Opacity',value,'number',apply,{min:0,max:1,step:.05});}
function widthControl(slot,value,apply,max){return field(slot,'Width',value,'number',apply,{min:.1,max,step:.5});}
 return {field, propertyChoice, propertyCheck, propertyName, vectorOptions, parameterRanges, drawingRegion, colorControls, opacityControl, widthControl, appearanceGroup, labelEditor, coordinateGrid, coordinateInput, measurementField, expressionPrecision};
}
