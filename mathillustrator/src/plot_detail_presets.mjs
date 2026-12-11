/** Shared preset identity; dimension-specific numerical settings remain independent. */
const freezePresets=presets=>Object.freeze(Object.fromEntries(Object.entries(presets).map(([key,value])=>[key,Object.freeze(value)])));
const presets=Object.freeze({2:freezePresets({fast:{plotQuality:'fast',plotBudget:80000,implicitGrid:18},balanced:{plotQuality:'balanced',plotBudget:1000000,implicitGrid:12},detailed:{plotQuality:'detailed',plotBudget:1000000,implicitGrid:8}}),3:freezePresets({fast:{detail:12},balanced:{detail:22},detailed:{detail:48}})});
export function plotDetailPreset(settings,dimension){
 return Object.entries(presets[dimension]??{}).find(([,values])=>Object.entries(values).every(([key,value])=>settings?.[key]===value))?.[0]??'custom';
}
export function applyPlotDetailPreset(settings,dimension,name){
 const table=presets[dimension];if(!table||!Object.hasOwn(table,name))return false;
 Object.assign(settings,table[name]);return true;
}
