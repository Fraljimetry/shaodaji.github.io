import {clone,get,validateDoc} from './model.mjs?cut=round21530837480661241897950508057';
import {recalculateAlgebra} from './algebra.mjs?cut=round21530837480661241897950508057';
import {newScene3D} from './plot3d.mjs?cut=round21530837480661241897950508057';

/** Stage the complete deleted snapshot before committing. In particular,
 * restoring a slider must not reuse a spatial object's ID or input name. */
export function restoreDeletedEntry(doc,source){
 if(!source||typeof source!=='object'||!Array.isArray(source.objects))throw Error('Invalid deletion snapshot.');
 if(source.detachedDependencies)throw Error('Restore blocked: defining objects belong to another project.');
 const records=key=>{
  const list=source[key]===undefined?[]:source[key];
  if(!Array.isArray(list)||list.some(o=>!o||typeof o!=='object'||Array.isArray(o)))throw Error('Invalid deletion snapshot.');
  return list;
 };
 const objects=records('objects'),geometry=records('geometry3d'),plots=records('plots3d'),sliders=records('sliders'),deps=records('spatialDependencies'),params=records('spatialSliders'),plotDeps=records('spatialPlotDependencies');
 if(!objects.length&&!geometry.length&&!plots.length&&!sliders.length)throw Error('Invalid deletion snapshot.');
 const liveGeometry=doc.scene3d?.geometry??[],livePlots=doc.scene3d?.plots??[],liveSliders=doc.algebra?.sliders??[];
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 if(geometry.length&&plotDeps.some(p=>!same(p,livePlots.find(x=>x.id===p.id))))throw Error('Restore blocked: defining plots changed.');
 if(geometry.length&&(deps.some(o=>!same(o,liveGeometry.find(x=>x.id===o.id)))||params.some(o=>!same(o,liveSliders.find(x=>x.name===o.name)))))throw Error('Restore blocked: defining objects or sliders changed.');
 for(const o of geometry)if(o.plotId!==undefined&&!plots.some(p=>p.id===o.plotId)&&!plotDeps.some(p=>p.id===o.plotId))throw Error('Restore blocked: defining plots changed.');
 const spatialNames=new Set(liveGeometry.flatMap(o=>[o.id,o.name??o.id])),sliderNames=new Set(liveSliders.map(s=>s.name));
 const collision=name=>{throw Error(`Restore blocked: ${name} has an ID or name already used in this project.`);};
 for(const o of geometry){
  const name=o.name??o.id;
  if(spatialNames.has(o.id)||spatialNames.has(name)||sliderNames.has(o.id)||sliderNames.has(name))collision(name);
  spatialNames.add(o.id);spatialNames.add(name);
 }
 for(const s of sliders){
  if(sliderNames.has(s.name)||spatialNames.has(s.name)||[...doc.objects,...objects].some(o=>o.name===s.name))collision(s.name);
  sliderNames.add(s.name);
 }
 const conflicting=objects.find(o=>get(doc,o.id)||doc.objects.some(existing=>existing.name===o.name))??plots.find(o=>livePlots.some(p=>p.id===o.id||p.name===o.name));
 if(conflicting)collision(conflicting.name??conflicting.id);
 const staged=clone(doc);
 if(sliders.length){staged.algebra??={sliders:[]};staged.algebra.sliders.push(...clone(sliders));}
 if(objects.length){
  staged.objects.push(...clone(objects));
  const ids=objects.map(o=>typeof o.id==='string'&&/^o[1-9]\d*$/.test(o.id)?Number(o.id.slice(1)):NaN),maximum=Math.max(...ids);
  if(!Number.isSafeInteger(maximum)||maximum>=Number.MAX_SAFE_INTEGER)throw Error('Invalid restored identifier.');
  staged.nextId=Math.max(staged.nextId,maximum+1);
 }
 if(geometry.length||plots.length){
  staged.scene3d??=newScene3D();
  if(geometry.length){staged.scene3d.geometry??=[];staged.scene3d.geometry.push(...clone(geometry));}
  if(plots.length){staged.scene3d.plots.push(...clone(plots));staged.scene3d.nextId=Math.max(staged.scene3d.nextId,...plots.map(p=>p.id+1));}
 }
 recalculateAlgebra(staged,{recoverUndefined:true});validateDoc(staged);
 Object.assign(doc,staged);
}
