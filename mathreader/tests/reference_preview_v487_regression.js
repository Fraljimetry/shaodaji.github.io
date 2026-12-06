// Exercise production async functions with deliberately delayed document operations.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {reportFailure} = require('./support/failure.cjs');
const src=fs.readFileSync(require('node:path').join(__dirname,'../js/70-command-ui-runtime.js'),'utf8');
const extract=n=>src.match(new RegExp('^async function '+n+'\\([\\s\\S]*?\\n}', 'm'))[0];
new Function('assert',`return (async()=>{${extract('referencePreviewData')}
${extract('referenceSnapshotData')}
${extract('referenceRenderedPage')}
let pdfDoc={},currentFileKey='A',referenceSnapshotCache=new Map(),referencePageRenderCache=new Map();
let resolveTarget; const resolveReferenceTarget=()=>new Promise(r=>resolveTarget=r); const snapshotKindForQuery=()=> 'generic';
let pending=referencePreviewData('x',1,0); pdfDoc={}; currentFileKey='B'; resolveTarget({page:1}); assert.equal(await pending,null);
let rejectPage; pdfDoc={getPage:()=>new Promise((_,r)=>rejectPage=r)}; currentFileKey='A';
const oldCache=referencePageRenderCache; pending=referenceRenderedPage(1); referencePageRenderCache=new Map([['A:1','new']]); rejectPage(new Error('old render')); await assert.rejects(pending,/old render/); assert.equal(referencePageRenderCache.get('A:1'),'new'); assert.equal(oldCache.size,0);
let resolvePage; pdfDoc={getPage:()=>new Promise(r=>resolvePage=r)}; referencePageRenderCache=new Map();
const document={createElement:()=>({getContext:()=>({})})}; pending=referenceSnapshotData({page:1,ratio:.5}); pdfDoc={}; currentFileKey='B'; resolvePage({getViewport:()=>({width:760,height:1000}),render:()=>({promise:Promise.resolve()})}); assert.equal(await pending,null); assert.equal(referenceSnapshotCache.size,0);
})()`)(assert).then(()=>console.log('6 asynchronous preview assertions passed')).catch(reportFailure);
